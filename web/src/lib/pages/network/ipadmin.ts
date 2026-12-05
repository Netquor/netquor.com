// The IP administration rate card and calculator on /network.html. Pure functions, so every number and sentence the page shows can be tested.
// The Svelte island (IpAdmin.svelte) owns the state and the DOM. Amounts are whole cents, so nothing is added up as a float.

export interface Rates {
    /** Per ASN per month: includes one prefix and 30 minutes of admin time. */
    asn: number;
    /** Per additional prefix per month. */
    prefix: number;
    /** Per hour beyond the included admin time. */
    hour: number;
    /** Per abuse ticket beyond ten per ASN per month. */
    ticket: number;
    ops: number;
    abuse247: number;
    rndns: number;
    /** Per IPv6 /48 per month, Netquor space. */
    v6: number;
    /** Per IPv4 address per month, Netquor space. */
    v4: number;
}

/** The published price keys for the recurring rate card. */
export const RATE_KEYS = {
    asn: "network.ip_admin_asn.month",
    prefix: "network.ip_admin_prefix.month",
    hour: "network.ip_admin_hour.hour",
    ticket: "network.ip_abuse_ticket.each",
    ops: "network.ip_ops_active.month",
    abuse247: "network.ip_abuse_247.month",
    rndns: "network.ip_rndns_api.month",
    v6: "network.ip_v6_48.month",
    v4: "network.ip_v4_addr.month",
} as const;

/** Last-known values in cents, used only when a key is missing from the snapshot. */
export const FALLBACK_RATES: Rates = { asn: 5000, prefix: 2000, hour: 12500, ticket: 1000, ops: 9900, abuse247: 4900, rndns: 1900, v6: 300, v4: 350 };

export interface Paths {
    v6Setup: number;
    lease: number;
    brokerMin: number;
    waitlistUpfront: number;
    waitlistSuccess: number;
    asn: number;
    launch: number;
    bundleLease: number;
    bundleOwn: number;
    emergency: number;
    bgpAudit: number;
    /** A review when a lessee has no authority to change the records. */
    review: number;
}

/** The published price keys for the one-time paths and services. */
export const PATH_KEYS = {
    v6Setup: "network.ip_setup_v6.once",
    lease: "network.ip_path_lease.once",
    brokerMin: "network.ip_path_broker_min.once",
    waitlistUpfront: "network.ip_path_waitlist_upfront.once",
    waitlistSuccess: "network.ip_path_waitlist_success.once",
    asn: "network.ip_path_asn.once",
    launch: "network.ip_path_launch.once",
    bundleLease: "network.ip_bundle_lease.once",
    bundleOwn: "network.ip_bundle_own.once",
    emergency: "network.ip_emergency.once",
    bgpAudit: "network.ip_bgp_audit.once",
    review: "network.ip_review.once",
} as const;

export const FALLBACK_PATHS: Paths = {
    v6Setup: 9900, lease: 35000, brokerMin: 75000, waitlistUpfront: 25000, waitlistSuccess: 25000,
    asn: 45000, launch: 49900, bundleLease: 84900, bundleOwn: 125000, emergency: 25000, bgpAudit: 35000, review: 14900,
};

/** The broker commission: 3% of the purchase, with the published minimum. */
export const BROKER_RATE_BPS = 300;

export type Bill = "month" | "year";

export interface IpState {
    asns: number;
    /** Prefixes in total. The first prefix of each ASN is included in the per-ASN fee. */
    prefixes: number;
    ops: boolean;
    abuse247: boolean;
    rndns: boolean;
    v6Blocks: number;
    v4Addrs: number;
    bill: Bill;
}

export const MAX_ASNS = 20;
export const MAX_PREFIXES = 200;
export const MAX_V6_BLOCKS = 64;
export const MAX_V4_ADDRS = 4096;

export const initialState = (): IpState => ({ asns: 1, prefixes: 1, ops: false, abuse247: false, rndns: false, v6Blocks: 0, v4Addrs: 0, bill: "month" });

const whole = (n: number, lo: number, hi: number): number => Math.max(lo, Math.min(Math.round(Number.isFinite(n) ? n : lo), hi));

/** Quantities pulled back into range: at least one prefix per ASN, and no more than the page allows. */
export const clampState = (s: IpState): IpState => {
    const asns = whole(s.asns, 1, MAX_ASNS);
    return {
        ...s,
        asns,
        prefixes: whole(s.prefixes, asns, MAX_PREFIXES),
        v6Blocks: whole(s.v6Blocks, 0, MAX_V6_BLOCKS),
        v4Addrs: whole(s.v4Addrs, 0, MAX_V4_ADDRS),
        bill: s.bill === "year" ? "year" : "month",
    };
};

/** $1,234.50, or $35 when the amount is whole dollars. */
export const money = (cents: number): string =>
    "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 });

/** 3% of the purchase price, never below the published minimum. 0 when there is no purchase. */
export const commission = (purchaseCents: number, minCents: number = FALLBACK_PATHS.brokerMin): number => {
    if (!Number.isFinite(purchaseCents) || purchaseCents <= 0) return 0;
    return Math.max(minCents, Math.round((purchaseCents * BROKER_RATE_BPS) / 10_000));
};

export interface QuoteLine { id: string; label: string; cents: number; amount: string }
export interface IpView {
    lines: QuoteLine[];
    monthlyCents: number;
    billedCents: number;
    per: string;
    note: string;
    summary: string;
    quote: string;
}

/** What the calculator shows for a state (already clamped). Yearly billing charges ten months and says what that saves. */
export const view = (r: Rates, s: IpState): IpView => {
    const asns = Math.max(1, s.asns);
    const extraPrefixes = Math.max(0, s.prefixes - asns);
    const lines: QuoteLine[] = [];
    const add = (id: string, label: string, cents: number) => lines.push({ id, label, cents, amount: money(cents) });

    add("asn", `${asns} ASN${asns > 1 ? "s" : ""} × ${money(r.asn)}`, asns * r.asn);
    if (extraPrefixes) add("prefix", `${extraPrefixes} extra prefix${extraPrefixes > 1 ? "es" : ""} × ${money(r.prefix)}`, extraPrefixes * r.prefix);
    if (s.ops) add("ops", "Active Ops", r.ops);
    if (s.abuse247) add("abuse247", "24/7 abuse escalation", r.abuse247);
    if (s.rndns) add("rndns", "rDNS and PTR automation API", r.rndns);
    if (s.v6Blocks) add("v6", `${s.v6Blocks} × IPv6 /48`, s.v6Blocks * r.v6);
    if (s.v4Addrs) add("v4", `${s.v4Addrs} × IPv4 address${s.v4Addrs > 1 ? "es" : ""}`, s.v4Addrs * r.v4);

    const monthlyCents = lines.reduce((sum, l) => sum + l.cents, 0);
    const yearly = s.bill === "year";
    const billedCents = yearly ? monthlyCents * 10 : monthlyCents;
    const prefixPhrase = s.prefixes === asns
        ? `${s.prefixes} prefix${s.prefixes > 1 ? "es" : ""} included`
        : `${s.prefixes} prefixes (${asns} included)`;
    const summary = `${asns} ASN${asns > 1 ? "s" : ""}, ${prefixPhrase}, ${asns * 30} minutes of admin a month` +
        (s.ops ? ", Active Ops" : "") + (s.abuse247 ? ", 24/7 abuse" : "") + (s.rndns ? ", rDNS API" : "") +
        (s.v6Blocks ? `, ${s.v6Blocks} extra IPv6 /48${s.v6Blocks > 1 ? "s" : ""}` : "") +
        (s.v4Addrs ? `, ${s.v4Addrs} extra IPv4 address${s.v4Addrs > 1 ? "es" : ""}` : "") + ".";

    const body = [
        `IP administration${yearly ? " (yearly)" : " (monthly)"}`,
        ...lines.map((l) => `+ ${l.label.replace("×", "x")}: ${l.amount}`),
        "",
        summary,
        `Estimated total: ${money(billedCents)} ${yearly ? "/ year" : "/ month"}`,
        "",
        "What I am building:",
    ].join("\n");

    return {
        lines,
        monthlyCents,
        billedCents,
        per: yearly ? "/ year" : "/ month",
        note: yearly
            ? `Yearly billing is ten months: ${money(monthlyCents * 2)} less than twelve monthly payments.`
            : "Month to month, 30 days' notice. ARIN and RIR fees are passed through at cost.",
        summary,
        quote: "mailto:hello@netquor.com?subject=" + encodeURIComponent("IP administration") + "&body=" + encodeURIComponent(body),
    };
};

/** Parses what a person types as dollars ("25000", "$25,000", "25000.50") into cents; null when it is not an amount. */
export const parseDollars = (text: string): number | null => {
    const t = text.trim().replace(/^\$/, "").replace(/,/g, "");
    if (!/^\d+(\.\d{1,2})?$/.test(t)) return null;
    return Math.round(Number(t) * 100);
};

export interface RateRow { id: string; name: string; amount: string; unit: string }
/** The recurring rate card, in the order the page shows it. */
export const rateRows = (r: Rates): RateRow[] => [
    { id: "asn", name: "ASN administration", amount: money(r.asn), unit: "per ASN per month, includes one prefix and 30 minutes of admin time" },
    { id: "prefix", name: "Another prefix", amount: money(r.prefix), unit: "per prefix per month, on the same ASN" },
    { id: "hour", name: "Admin time beyond the included 30 minutes", amount: money(r.hour), unit: "per hour" },
    { id: "ticket", name: "Abuse tickets beyond ten per ASN a month", amount: money(r.ticket), unit: "per ticket" },
    { id: "v6", name: "IPv6 space from Netquor", amount: money(r.v6), unit: "per /48 per month" },
    { id: "v4", name: "IPv4 space from Netquor", amount: money(r.v4), unit: "per address per month" },
    { id: "ops", name: "Active Ops", amount: money(r.ops), unit: "per month: we watch the routes and answer the carrier" },
    { id: "abuse247", name: "24/7 abuse escalation", amount: money(r.abuse247), unit: "per month" },
    { id: "rndns", name: "rDNS and PTR automation API", amount: money(r.rndns), unit: "per month" },
];

export interface PathRow { id: string; name: string; amount: string; note: string }
/** The one-time paths, in the order the page shows them. Every other price in a note comes from the rate card, so it cannot drift. */
export const pathRows = (p: Paths, r: Rates): PathRow[] => [
    { id: "v6", name: "IPv6 /48 setup", amount: money(p.v6Setup), note: `The space is ${money(r.v6)} a month once it is set up.` },
    { id: "lease", name: "Lease setup through a partner", amount: money(p.lease), note: "We find the space, check the terms and put it on your session." },
    { id: "broker", name: "Broker purchase", amount: `${money(p.brokerMin)} minimum`, note: `3% of the purchase price; the minimum applies below ${money(Math.round(p.brokerMin / (BROKER_RATE_BPS / 10_000)))}.` },
    { id: "waitlist", name: "ARIN IPv4 waiting list", amount: `${money(p.waitlistUpfront)} + ${money(p.waitlistSuccess)}`, note: "Half up front, half when ARIN allocates the space. The list decides when." },
    { id: "asn", name: "ASN and ARIN records", amount: money(p.asn), note: "Organization, points of contact and the ASN, with the roles scoped to you." },
    { id: "launch", name: "Technical launch", amount: money(p.launch), note: "RPKI, IRR, prefix filters and the first announcement; includes 90 days of administration." },
    { id: "emergency", name: "Emergency route or RPKI fix", amount: money(p.emergency), note: "Per incident, when a route or an RPKI object is already down." },
    { id: "audit", name: "BGP and prefix-filter audit", amount: money(p.bgpAudit), note: "A written review of what you announce and who accepts it." },
    { id: "review", name: "Records review with no authority to change them", amount: money(p.review), note: `For a lessee whose provider holds the records; then ${money(r.hour)} an hour if you want us to keep asking.` },
];

/** The bundles, with what each replaces and what it saves. Computed from the published parts so a bundle never claims a saving it does not give. */
export interface Bundle {
    id: string;
    name: string;
    cents: number;
    partsCents: number;
    savingCents: number;
    includes: string;
    note: string;
}

export const bundles = (p: Paths, r: Rates): Bundle[] => {
    const leaseAndLaunch = p.lease + p.launch;
    const ownParts = p.asn + p.waitlistUpfront + p.waitlistSuccess + p.launch;
    return [
        {
            id: "v6", name: "IPv6 Now", cents: p.v6Setup, partsCents: p.v6Setup, savingCents: 0,
            includes: `An IPv6 /48, announced for you, then ${money(r.v6)} a month for the space.`,
            note: "One invoice for the setup; the space is billed monthly.",
        },
        {
            id: "lease", name: "Lease & Launch", cents: p.bundleLease, partsCents: leaseAndLaunch, savingCents: leaseAndLaunch - p.bundleLease,
            includes: "Lease setup through a partner, then the technical launch, on one invoice.",
            note: p.bundleLease === leaseAndLaunch ? "The same as the two parts, with one invoice and one owner." : `${money(leaseAndLaunch - p.bundleLease)} less than the two parts.`,
        },
        {
            id: "own", name: "Own It", cents: p.bundleOwn, partsCents: ownParts, savingCents: ownParts - p.bundleOwn,
            includes: "An ASN, both ARIN waiting-list payments and the technical launch.",
            note: `${money(ownParts - p.bundleOwn)} less than the parts. The waiting list decides when space arrives; no one can promise a date.`,
        },
    ];
};

/** The commission quote shown beside the calculator. `purchase` is in cents; 0 means "not entered yet". */
export interface CommissionView { amountCents: number; amount: string; atMinimum: boolean; launchCents: number; totalCents: number; total: string }
export const commissionView = (p: Paths, purchaseCents: number, withLaunch: boolean): CommissionView => {
    const amountCents = commission(purchaseCents, p.brokerMin);
    const launchCents = withLaunch ? p.launch : 0;
    return {
        amountCents,
        amount: money(amountCents),
        atMinimum: purchaseCents > 0 && Math.round((purchaseCents * BROKER_RATE_BPS) / 10_000) < p.brokerMin,
        launchCents,
        totalCents: amountCents + launchCents,
        total: money(amountCents + launchCents),
    };
};
