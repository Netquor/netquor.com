<script lang="ts">
    // The IP administration calculator: a Svelte island on /network.html. Every amount comes from ipadmin.ts, so the numbers can be tested.
    // Prices are read from the price cache; the seed values are only a fallback when a key is missing.
    import { page } from "$app/state";
    import { priceText } from "#lib/priceFallbacks.ts";
    import {
        bundles, clampState, commissionView, FALLBACK_PATHS, FALLBACK_RATES, initialState, money, parseDollars,
        PATH_KEYS, pathRows, RATE_KEYS, rateRows, view, type Bill, type IpState, type Paths, type Rates,
    } from "./ipadmin.ts";

    const cents = (key: string, fallback: number): number => {
        const n = Number(priceText(page.data.prices, key, "int", undefined, page.data.priceVersion ?? 0, () => {}));
        return Number.isFinite(n) ? n : fallback;
    };

    const rates = $derived<Rates>({
        asn: cents(RATE_KEYS.asn, FALLBACK_RATES.asn),
        prefix: cents(RATE_KEYS.prefix, FALLBACK_RATES.prefix),
        hour: cents(RATE_KEYS.hour, FALLBACK_RATES.hour),
        ticket: cents(RATE_KEYS.ticket, FALLBACK_RATES.ticket),
        ops: cents(RATE_KEYS.ops, FALLBACK_RATES.ops),
        abuse247: cents(RATE_KEYS.abuse247, FALLBACK_RATES.abuse247),
        rndns: cents(RATE_KEYS.rndns, FALLBACK_RATES.rndns),
        v6: cents(RATE_KEYS.v6, FALLBACK_RATES.v6),
        v4: cents(RATE_KEYS.v4, FALLBACK_RATES.v4),
    });
    const paths = $derived<Paths>({
        v6Setup: cents(PATH_KEYS.v6Setup, FALLBACK_PATHS.v6Setup),
        lease: cents(PATH_KEYS.lease, FALLBACK_PATHS.lease),
        brokerMin: cents(PATH_KEYS.brokerMin, FALLBACK_PATHS.brokerMin),
        waitlistUpfront: cents(PATH_KEYS.waitlistUpfront, FALLBACK_PATHS.waitlistUpfront),
        waitlistSuccess: cents(PATH_KEYS.waitlistSuccess, FALLBACK_PATHS.waitlistSuccess),
        asn: cents(PATH_KEYS.asn, FALLBACK_PATHS.asn),
        launch: cents(PATH_KEYS.launch, FALLBACK_PATHS.launch),
        bundleLease: cents(PATH_KEYS.bundleLease, FALLBACK_PATHS.bundleLease),
        bundleOwn: cents(PATH_KEYS.bundleOwn, FALLBACK_PATHS.bundleOwn),
        emergency: cents(PATH_KEYS.emergency, FALLBACK_PATHS.emergency),
        bgpAudit: cents(PATH_KEYS.bgpAudit, FALLBACK_PATHS.bgpAudit),
        review: cents(PATH_KEYS.review, FALLBACK_PATHS.review),
    });

    let st = $state<IpState>(initialState());
    let purchase = $state("");
    let withLaunch = $state(false);
    const clamped = $derived(clampState(st));
    const v = $derived(view(rates, clamped));
    const commissionQuote = $derived(commissionView(paths, parseDollars(purchase) ?? 0, withLaunch));
    const bundleRows = $derived(bundles(paths, rates));
    const pathTable = $derived(pathRows(paths, rates));

    const pickBill = (bill: Bill) => { st.bill = bill; };
    const reset = () => { st = initialState(); };
</script>

<div class="ipadmin">
    <div class="row g-4">
        <div class="col-lg-7">
            <div class="ipadmin-card">
                <h3 class="h5 fw-bold mb-1">Administration rate card</h3>
                <p class="text-muted small mb-3">One ASN with one prefix is {money(rates.asn)} a month. Each ASN includes 30 minutes of admin time; extra work is billed by the hour.</p>
                <div class="table-responsive">
                    <table class="table table-sm align-middle ipadmin-table mb-0">
                        <caption class="visually-hidden">Monthly IP administration prices</caption>
                        <thead><tr><th scope="col">Item</th><th scope="col" class="text-end">Price</th><th scope="col">Unit</th></tr></thead>
                        <tbody>
                            {#each rateRows(rates) as row (row.id)}
                                <tr><th scope="row" class="fw-semibold">{row.name}</th><td class="text-end text-nowrap text-info">{row.amount}</td><td class="text-muted small">{row.unit}</td></tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div class="col-lg-5">
            <div class="ipadmin-card">
                <div class="d-flex justify-content-between align-items-center gap-2 mb-3">
                    <h3 class="h5 fw-bold mb-0">Your administration</h3>
                    <div class="seg" role="group" aria-label="Billing period">
                        <button type="button" aria-pressed={st.bill === "month"} onclick={() => pickBill("month")}>Monthly</button>
                        <button type="button" aria-pressed={st.bill === "year"} onclick={() => pickBill("year")}>Yearly</button>
                    </div>
                </div>
                <div class="row g-3">
                    <div class="col-6">
                        <label class="form-label small text-muted" for="ip-asns">ASNs</label>
                        <input id="ip-asns" class="form-control" type="number" min="1" max="20" bind:value={st.asns} />
                    </div>
                    <div class="col-6">
                        <label class="form-label small text-muted" for="ip-prefixes">Prefixes</label>
                        <input id="ip-prefixes" class="form-control" type="number" min={clamped.asns} max="200" bind:value={st.prefixes} />
                    </div>
                    <div class="col-6">
                        <label class="form-label small text-muted" for="ip-v6">Extra IPv6 /48s</label>
                        <input id="ip-v6" class="form-control" type="number" min="0" max="64" bind:value={st.v6Blocks} />
                    </div>
                    <div class="col-6">
                        <label class="form-label small text-muted" for="ip-v4">Extra IPv4 addresses</label>
                        <input id="ip-v4" class="form-control" type="number" min="0" max="4096" bind:value={st.v4Addrs} />
                    </div>
                </div>
                <div class="d-flex flex-wrap gap-3 mt-3 small">
                    <label class="form-check mb-0"><input class="form-check-input" type="checkbox" bind:checked={st.ops} /> <span class="form-check-label">Active Ops</span></label>
                    <label class="form-check mb-0"><input class="form-check-input" type="checkbox" bind:checked={st.abuse247} /> <span class="form-check-label">24/7 abuse</span></label>
                    <label class="form-check mb-0"><input class="form-check-input" type="checkbox" bind:checked={st.rndns} /> <span class="form-check-label">rDNS API</span></label>
                </div>
                <div class="stack mt-3" aria-live="polite">
                    {#each v.lines as line (line.id)}
                        <div class="blk"><span>{line.label}</span><span class="amt">{line.amount}</span></div>
                    {/each}
                </div>
                <div class="border-top border-white border-opacity-10 mt-3 pt-3">
                    <div class="d-flex justify-content-between align-items-baseline">
                        <span class="text-muted">Total</span>
                        <span><span class="display-6 fw-black total">{money(v.billedCents)}</span> <span class="text-muted small">{v.per}</span></span>
                    </div>
                    <div class="small text-muted mt-2">{v.summary}</div>
                    <a class="btn btn-primary-cyber w-100 mt-3" href={v.quote}>Request this administration</a>
                    <p class="text-muted small mt-2 mb-0">{v.note}</p>
                </div>
                <button type="button" class="btn btn-link btn-sm px-0 mt-2 text-muted" onclick={reset}>Reset</button>
            </div>
        </div>
    </div>

    <div class="row g-4 mt-2">
        <div class="col-lg-7">
            <div class="ipadmin-card h-100">
                <h3 class="h5 fw-bold mb-1">Getting the space and the number</h3>
                <p class="text-muted small mb-3">One-time work, priced before it starts. You remain the registrant; Netquor holds scoped, revocable roles while we do the work.</p>
                <div class="table-responsive">
                    <table class="table table-sm align-middle ipadmin-table mb-0">
                        <caption class="visually-hidden">One-time IP administration prices</caption>
                        <thead><tr><th scope="col">Path</th><th scope="col" class="text-end">Price</th><th scope="col">What it covers</th></tr></thead>
                        <tbody>
                            {#each pathTable as row (row.id)}
                                <tr><th scope="row" class="fw-semibold">{row.name}</th><td class="text-end text-nowrap text-info">{row.amount}</td><td class="text-muted small">{row.note}</td></tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div class="col-lg-5">
            <div class="ipadmin-card h-100">
                <h3 class="h5 fw-bold mb-1">Buying space through us</h3>
                <p class="text-muted small mb-3">The commission is 3% of the purchase price, with a {money(paths.brokerMin)} minimum. Enter the price you are paying for the space.</p>
                <label class="form-label small text-muted" for="ip-purchase">Purchase price</label>
                <div class="input-group">
                    <span class="input-group-text">$</span>
                    <input id="ip-purchase" class="form-control" inputmode="decimal" placeholder="25,000" autocomplete="off" bind:value={purchase} />
                </div>
                <label class="form-check mt-3 small"><input class="form-check-input" type="checkbox" bind:checked={withLaunch} /> <span class="form-check-label">Add the technical launch, {money(paths.launch)}</span></label>
                <div class="border-top border-white border-opacity-10 mt-3 pt-3">
                    <div class="d-flex justify-content-between align-items-baseline">
                        <span class="text-muted">Commission</span>
                        <span class="h4 fw-black mb-0">{commissionQuote.amount}</span>
                    </div>
                    {#if commissionQuote.atMinimum}
                        <div class="small text-muted mt-1">3% is less than the minimum, so the minimum applies.</div>
                    {/if}
                    <div class="d-flex justify-content-between align-items-baseline mt-2 small">
                        <span class="text-muted">{withLaunch ? "With the launch" : "Space only"}</span>
                        <span class="text-info">{commissionQuote.total}</span>
                    </div>
                </div>
                <p class="text-muted small mt-3 mb-0">We do not mark up the space itself. The seller is paid directly; the commission is our fee for the search, the checks and the transfer.</p>
                <a class="btn btn-outline-info rounded-pill w-100 mt-3" href="mailto:hello@netquor.com?subject=IP%20purchase%20through%20Netquor">Tell us what you are buying</a>
            </div>
        </div>
    </div>

    <div class="row g-4 mt-2">
        {#each bundleRows as b (b.id)}
            <div class="col-lg-4">
                <div class="feature-card h-100 d-flex flex-column">
                    <h3 class="h5 fw-bold text-info">{b.name}</h3>
                    <div class="my-2"><span class="display-6 fw-black">{money(b.cents)}</span> <span class="text-muted small">one time</span></div>
                    <p class="text-muted small mb-2">{b.includes}</p>
                    <p class="text-muted small mb-0 mt-auto">{b.savingCents > 0 ? `Saves ${money(b.savingCents)} against the parts. ` : ""}{b.note}</p>
                </div>
            </div>
        {/each}
    </div>
    <p class="text-muted small mt-3 mb-0">Prices in USD. Month to month, 30 days' notice; yearly billing is ten months. ARIN and RIR fees are passed through at cost. A customer who already leases space with no authority to change the records is quoted separately: {money(paths.review)} for the review, then {money(rates.hour)} an hour.</p>
    <p class="text-muted small mt-2 mb-0">A company under two years old or a team under ten pays half the ASN fee ({money(rates.asn / 2)} a month) for the first 12 months. Space and one-time work are not discounted.</p>
</div>
