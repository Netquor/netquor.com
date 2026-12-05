<script lang="ts">
    // Real IPs for your homelab. The terminal types itself out when it scrolls into view (and shows everything at once without JavaScript): the "typing" class on <html> hides the lines and the "play" class on .term runs the animation.
    import { onMount } from "svelte";
    import { page } from "$app/state";
    import { priceText } from "#lib/priceFallbacks.ts";
    import { initTerminal } from "./terminal";

    const fromPrice = $derived(priceText(page.data.prices, "network.from.month", "usd0", undefined, page.data.priceVersion ?? 0, typeof window === "undefined" ? undefined : () => {}));

    onMount(() => initTerminal(document));
</script>

<section class="homelab" id="homelab">
    <div class="container">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <p class="nq-eyebrow">For homelabbers</p>
                <svg class="nq-ipart" viewBox="0 0 240 96" aria-hidden="true" focusable="false">
                    <g class="rack">
                        <rect x="6" y="6" width="58" height="84" rx="6"/>
                        <rect x="14" y="16" width="42" height="16" rx="3"/><circle class="led l1" cx="22" cy="24" r="2.200"/><path d="M32 24h18"/>
                        <rect x="14" y="38" width="42" height="16" rx="3"/><circle class="led l2" cx="22" cy="46" r="2.200"/><path d="M32 46h18"/>
                        <rect x="14" y="60" width="42" height="16" rx="3"/><circle class="led l3" cx="22" cy="68" r="2.200"/><path d="M32 68h18"/>
                    </g>
                    <path class="tunnel" d="M68 48h92"/>
                    <circle class="packet p1" cx="68" cy="48" r="3"/>
                    <circle class="packet p2" cx="68" cy="48" r="3"/>
                    <g class="globe">
                        <circle class="ping" cx="198" cy="48" r="30"/>
                        <circle cx="198" cy="48" r="30"/>
                        <ellipse cx="198" cy="48" rx="12" ry="30"/>
                        <path d="M168 48h60M174 32h48M174 64h48"/>
                    </g>
                    <g class="tag"><rect x="92" y="2" width="76" height="20" rx="10"/><text x="130" y="16" text-anchor="middle">203.0.113.42</text></g>
                </svg>

                <h2 class="hello mb-4"><span class="nq-mark">Real IPs</span> for your homelab</h2>
                <p class="lead text-muted mb-4">Your rack deserves real IPs. Bring up a WireGuard tunnel and get a static, routable IPv4 address and an IPv6 /56 from our own network, AS403008. Host your stuff without port-forwarding through a CGNAT or a rotating residential address.</p>
                <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="chip"><i class="bi bi-globe2"></i> Static IPv4</span>
                    <span class="chip"><i class="bi bi-hash"></i> IPv6 /56 included</span>
                    <span class="chip"><i class="bi bi-shield-lock"></i> Plain WireGuard</span>
                    <span class="chip"><i class="bi bi-diagram-3"></i> VyOS-friendly</span>
                    <span class="chip"><i class="bi bi-calendar-x"></i> No contracts</span>
                    <span class="chip"><i class="bi bi-mortarboard"></i> Half off for students</span>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-3">
                    <div class="price-pop"><span class="text-muted small">from</span><b data-price="network.from.month" data-fmt="usd0">{fromPrice}</b><span class="text-muted small">/ month</span></div>
                    <a href="/network.html#build" class="btn btn-primary-cyber btn-lg">Build your setup</a>
                    <a href="/network.html#pricing" class="btn btn-outline-info btn-lg">See pricing</a>
                    <a href="/subnet-calculator.html" class="btn btn-outline-info btn-lg">Free subnet calculator</a>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="term" role="img" aria-label="Example terminal: bring up a WireGuard tunnel and get a routable public IP address">
                    <div class="term-bar"><span></span><span></span><span></span><em>homelab ~ netquor</em></div>
                    <div class="term-body" aria-hidden="true">
                        <span class="l" style="--d:.3s"><span class="p">~ $</span> sudo wg-quick up netquor</span>
                        <span class="l dim" style="--d:1.3s">[#] ip link add netquor type wireguard</span>
                        <span class="l dim" style="--d:2.2s">[#] ip -4 address add <span class="ip">203.0.113.42</span>/32 dev netquor</span>
                        <span class="l" style="--d:3.2s"><span class="p">~ $</span> curl -4 ifconfig.me</span>
                        <span class="l ip" style="--d:4.2s">{"203.0.113.42   "}<span class="dim"># static, routable, yours</span></span>
                        <span class="l" style="--d:5.2s"><span class="p">~ $</span> nc -vz 203.0.113.42 443</span>
                        <span class="l ok" style="--d:6.2s">Connection succeeded!</span>
                        <span class="l" style="--d:7s"><span class="p">~ $</span> <span class="cur"></span></span>
                    </div>
                </div>
                <p class="text-muted small text-center mt-2 mb-0">Example output with a documentation address.</p>
            </div>
        </div>
    </div>
</section>

<style>
    /* The section and its terminal: class names no other page uses, so the rules are scoped to this component. `typing` is on <html> and `play` is added to .term by initTerminal, so those two are :global. */
    .homelab { position: relative; padding: 90px 0 70px; overflow: hidden; }
    .homelab .container { position: relative; }
    .hello { margin: 0; }
    .price-pop { display: inline-flex; align-items: baseline; gap: .35rem; padding: 8px 16px; border-radius: 12px; background: var(--nq-s1); border: 1px solid var(--nq-line-2); font-variant-numeric: tabular-nums; }
    .price-pop b { font-family: var(--nq-display); font-size: 1.75rem; font-weight: 600; color: var(--nq-ink); }
    .term { background: #090c10; border: 1px solid var(--nq-line-2); border-radius: 14px; overflow: hidden; font-family: var(--nq-mono); }
    .term-bar { display: flex; align-items: center; gap: 7px; padding: .65rem .9rem; background: rgba(255, 255, 255, .04); border-bottom: 1px solid rgba(255, 255, 255, .06); }
    .term-bar span { width: 10px; height: 10px; border-radius: 50%; background: var(--nq-s3); }
    .term-bar em { margin-left: .5rem; font-style: normal; font-size: .75rem; color: var(--nq-ink-3); }
    .term-body { padding: 1.1rem 1.2rem 1.3rem; font-size: .82rem; line-height: 1.75; color: #cbd5e1; }
    .term-body .l { display: block; white-space: pre-wrap; overflow-wrap: anywhere; }
    :global(.typing) .term-body .l { clip-path: inset(0 100% 0 0); }
    :global(.typing) .term:global(.play) .term-body .l { animation: reveal .9s steps(34) forwards; animation-delay: var(--d, 0s); }
    .term-body .p { color: var(--nq-accent-t); } .term-body .ok { color: var(--nq-ok); } .term-body .dim { color: var(--nq-ink-3); } .term-body .ip { color: var(--nq-ink); }
    .term-body .cur { display: inline-block; width: .55em; height: 1.05em; background: var(--nq-accent-t); vertical-align: -.18em; animation: blink 1s steps(1) infinite; }
    @keyframes reveal { to { clip-path: inset(0 0 0 0); } }
    @keyframes blink { 50% { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) {
        :global(.typing) .term-body .l, :global(.typing) .term:global(.play) .term-body .l { clip-path: none; animation: none; }
    }
</style>
