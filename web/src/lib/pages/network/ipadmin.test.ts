import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
    bundles, clampState, commission, commissionView, FALLBACK_PATHS, FALLBACK_RATES, initialState, money, parseDollars,
    PATH_KEYS, pathRows, RATE_KEYS, rateRows, view, type IpState, type Paths, type Rates,
} from "./ipadmin";

const REPO = join(import.meta.dir, "../../../../..");
const SEED = JSON.parse(readFileSync(join(REPO, "server/data/prices.seed.json"), "utf8")) as { prices: Record<string, { amountCents: number }> };
const seeded = (key: string): number => {
    const p = SEED.prices[key];
    if (!p) throw new Error(`the seed has no ${key}`);
    return p.amountCents;
};
const rates = (): Rates => ({
    asn: seeded(RATE_KEYS.asn), prefix: seeded(RATE_KEYS.prefix), hour: seeded(RATE_KEYS.hour), ticket: seeded(RATE_KEYS.ticket),
    ops: seeded(RATE_KEYS.ops), abuse247: seeded(RATE_KEYS.abuse247), rndns: seeded(RATE_KEYS.rndns), v6: seeded(RATE_KEYS.v6), v4: seeded(RATE_KEYS.v4),
});
const paths = (): Paths => ({
    v6Setup: seeded(PATH_KEYS.v6Setup), lease: seeded(PATH_KEYS.lease), brokerMin: seeded(PATH_KEYS.brokerMin),
    waitlistUpfront: seeded(PATH_KEYS.waitlistUpfront), waitlistSuccess: seeded(PATH_KEYS.waitlistSuccess), asn: seeded(PATH_KEYS.asn),
    launch: seeded(PATH_KEYS.launch), bundleLease: seeded(PATH_KEYS.bundleLease), bundleOwn: seeded(PATH_KEYS.bundleOwn),
    emergency: seeded(PATH_KEYS.emergency), bgpAudit: seeded(PATH_KEYS.bgpAudit), review: seeded(PATH_KEYS.review),
});

describe("the seed and the last-known values", () => {
    test("every rate and path key is in the seed and equals the fallback the page carries", () => {
        for (const [name, key] of Object.entries(RATE_KEYS)) expect(rates()[name as keyof Rates]).toBe(FALLBACK_RATES[name as keyof Rates]);
        for (const [name, key] of Object.entries(PATH_KEYS)) expect(paths()[name as keyof Paths]).toBe(FALLBACK_PATHS[name as keyof Paths]);
    });
});

describe("money and clamping", () => {
    test("money drops the cents on whole dollars", () => {
        expect(money(0)).toBe("$0");
        expect(money(5000)).toBe("$50");
        expect(money(350)).toBe("$3.50");
        expect(money(123450)).toBe("$1,234.50");
        expect(money(125000)).toBe("$1,250");
    });
    test("clamp keeps at least one prefix per ASN and caps the quantities", () => {
        expect(clampState({ ...initialState(), asns: 3, prefixes: 1 }).prefixes).toBe(3);
        expect(clampState({ ...initialState(), asns: 0, prefixes: 0 })).toMatchObject({ asns: 1, prefixes: 1 });
        expect(clampState({ ...initialState(), asns: 99, prefixes: 999 })).toMatchObject({ asns: 20, prefixes: 200 });
        expect(clampState({ ...initialState(), v6Blocks: 999, v4Addrs: 99999 })).toMatchObject({ v6Blocks: 64, v4Addrs: 4096 });
    });
});

describe("the calculator", () => {
    test("the entry state is one ASN, one prefix, $50 a month", () => {
        const v = view(rates(), initialState());
        expect(v.monthlyCents).toBe(5000);
        expect(v.billedCents).toBe(5000);
        expect(v.per).toBe("/ month");
        expect(v.lines.map((l) => l.label)).toEqual(["1 ASN × $50"]);
        expect(v.summary).toBe("1 ASN, 1 prefix included, 30 minutes of admin a month.");
        expect(v.note).toContain("Month to month");
    });
    test("extra prefixes are $20 each; the first prefix of every ASN is included", () => {
        const s: IpState = { ...initialState(), asns: 2, prefixes: 5 };
        const v = view(rates(), s);
        expect(v.lines[0]).toMatchObject({ id: "asn", cents: 10000, amount: "$100" });
        expect(v.lines[1]).toMatchObject({ id: "prefix", label: "3 extra prefixes × $20", cents: 6000 });
        expect(v.monthlyCents).toBe(16000);
        expect(v.summary).toContain("2 ASNs, 5 prefixes (2 included), 60 minutes");
    });
    test("add-ons and extra space are added at the published rates", () => {
        const s: IpState = { ...initialState(), ops: true, abuse247: true, rndns: true, v6Blocks: 2, v4Addrs: 3 };
        const v = view(rates(), s);
        expect(v.lines.map((l) => l.id)).toEqual(["asn", "ops", "abuse247", "rndns", "v6", "v4"]);
        expect(v.lines.find((l) => l.id === "v6")?.amount).toBe("$6");
        expect(v.lines.find((l) => l.id === "v4")?.amount).toBe("$10.50");
        expect(v.monthlyCents).toBe(5000 + 9900 + 4900 + 1900 + 600 + 1050);
        expect(v.summary).toContain("Active Ops, 24/7 abuse, rDNS API, 2 extra IPv6 /48s, 3 extra IPv4 addresses");
    });
    test("yearly billing is ten months and says what it saves", () => {
        const s: IpState = { ...initialState(), asns: 2, prefixes: 3, bill: "year" };
        const v = view(rates(), s);
        expect(v.monthlyCents).toBe(12000);
        expect(v.billedCents).toBe(120000);
        expect(v.per).toBe("/ year");
        expect(v.note).toBe("Yearly billing is ten months: $240 less than twelve monthly payments.");
    });
    test("the request carries the lines and the total", () => {
        const v = view(rates(), initialState());
        const mail = decodeURIComponent(v.quote);
        expect(mail).toContain("subject=IP administration");
        expect(mail).toContain("+ 1 ASN x $50: $50");
        expect(mail).toContain("Estimated total: $50 / month");
    });
});

describe("the one-time paths and bundles", () => {
    test("the rate card lists the hourly and ticket prices", () => {
        const rows = rateRows(rates());
        expect(rows.find((r) => r.id === "hour")?.amount).toBe("$125");
        expect(rows.find((r) => r.id === "ticket")?.amount).toBe("$10");
        expect(rows.find((r) => r.id === "v4")?.amount).toBe("$3.50");
    });
    test("the path table lists the commission minimum and the waiting list in two parts", () => {
        const rows = pathRows(paths(), rates());
        expect(rows.find((r) => r.id === "broker")?.amount).toBe("$750 minimum");
        expect(rows.find((r) => r.id === "waitlist")?.amount).toBe("$250 + $250");
        expect(rows.find((r) => r.id === "review")?.amount).toBe("$149");
    });
    test("the notes take their other prices from the rate card", () => {
        const rows = pathRows(paths(), rates());
        expect(rows.find((r) => r.id === "v6")?.note).toBe("The space is $3 a month once it is set up.");
        expect(rows.find((r) => r.id === "broker")?.note).toContain("below $25,000");
        expect(rows.find((r) => r.id === "review")?.note).toContain("$125 an hour");
        expect(bundles(paths(), rates()).find((b) => b.id === "v6")?.includes).toContain("$3 a month");
    });
    test("the bundles are computed from the parts: Lease & Launch matches, Own It saves $199", () => {
        const b = bundles(paths(), rates());
        const lease = b.find((x) => x.id === "lease")!;
        const own = b.find((x) => x.id === "own")!;
        expect(lease.partsCents).toBe(35000 + 49900);
        expect(lease.savingCents).toBe(0);
        expect(own.partsCents).toBe(45000 + 25000 + 25000 + 49900);
        expect(own.savingCents).toBe(19900);
        expect(own.note).toContain("$199 less than the parts");
        expect(own.note).toContain("no one can promise a date");
    });
});

describe("the broker commission", () => {
    test("3% of the purchase, with the $750 minimum", () => {
        expect(commission(0)).toBe(0);
        expect(commission(1000000)).toBe(75000); // $10,000: 3% is $300, so the minimum applies
        expect(commission(2500000)).toBe(75000); // $25,000: exactly $750
        expect(commission(5000000)).toBe(150000); // $50,000
        expect(commission(10000000)).toBe(300000); // $100,000
    });
    test("the quote shows the minimum and can add the launch", () => {
        const atMin = commissionView(paths(), 1000000, false);
        expect(atMin).toMatchObject({ amountCents: 75000, amount: "$750", atMinimum: true, total: "$750" });
        const big = commissionView(paths(), 5000000, true);
        expect(big).toMatchObject({ amountCents: 150000, atMinimum: false, launchCents: 49900, totalCents: 199900, total: "$1,999" });
        expect(commissionView(paths(), 0, false)).toMatchObject({ amountCents: 0, amount: "$0", atMinimum: false });
    });
    test("a typed purchase price becomes cents", () => {
        expect(parseDollars("25000")).toBe(2500000);
        expect(parseDollars("$25,000")).toBe(2500000);
        expect(parseDollars("25000.50")).toBe(2500050);
        expect(parseDollars("")).toBeNull();
        expect(parseDollars("25,00x")).toBeNull();
    });
});
