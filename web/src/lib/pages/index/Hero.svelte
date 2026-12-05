<script lang="ts">
    // The stage shows three cards at a time and turns through every product. Names and links are the real pages; nothing here is a client logo or a quote.
    const PRODUCTS = [
        { name: "Networking", img: "rack", icon: "diagram-3", line: "Ubiquiti and VyOS software-defined networks, designed, installed and watched.", href: "/network.html" },
        { name: "Managed Services", img: "managed-services", icon: "hdd-network", line: "One team for the network, the devices and the calls, on a flat monthly plan.", href: "/sdn.html" },
        { name: "Websites", img: "website", icon: "code-square", line: "Custom web applications and sites, built and hosted by the same people.", href: "/#services" },
        { name: "Hosted PBX", img: "phone", icon: "telephone", line: "Netquor Phone, business calling with no phone closet. In early access.", href: "https://phone.netquor.com/" },
        { name: "Access Solutions", img: "door", icon: "key", line: "Digital Access for doors and buildings, with plans from Plus to Scale.", href: "/digitalaccess.html" },
        { name: "VPN", img: "vpn", icon: "shield-lock", line: "Private tunnels for people and sites, from Lite to Gigabit.", href: "/vpn.html" },
        { name: "Smart Home", img: "smart-home", icon: "house-heart", line: "Hosted Home Assistant, set up and kept current for you.", href: "/homeassistant.html" },
        { name: "Device Management", img: "devices", icon: "laptop", line: "Netquor Fleet keeps Macs, iPhones and iPads patched and enrolled.", href: "/fleet.html" },
        { name: "Network Solutions", img: "network-solutions", icon: "router", line: "Routable IP space on our own network, AS403008, for labs and small offices.", href: "#homelab" },
        { name: "Hosting", img: "hosting", icon: "cloud", line: "All Source Hosting, our hosting arm, for sites, mail and apps.", href: "https://www.allsourcehosting.com/" },
        { name: "Netquor Central", img: "digital-id", icon: "building", line: "One sign-in for every Netquor product and its bill.", href: "/central.html" },
    ];
    let i = $state(0);
    let paused = $state(false);
    let hold = $state(false);
    const n = PRODUCTS.length;
    const at = (k: number) => PRODUCTS[((k % n) + n) % n];
    let shown = $derived([at(i - 1), at(i), at(i + 1)]);
    $effect(() => {
        if (paused || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setInterval(() => (i = (i + 1) % n), 3800);
        return () => clearInterval(t);
    });
</script>

<!-- Home opening, in the shape of a stage: one large line, three lit cards that turn through the products, then a short manifesto. -->
<header class="hero-section nq-hero-home nq-stage">
    <svg class="nq-bolts" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
        <path class="b b1" d="M300 0 L282 70 L318 118 L270 196 L306 246 L252 340"/>
        <path class="b b1 is-fork" d="M306 246 L352 290 L334 352"/>
        <path class="b b2" d="M905 0 L926 64 L890 130 L938 206 L902 270 L950 372"/>
        <path class="b b2 is-fork" d="M938 206 L990 238 L978 300"/>
        <path class="b b3" d="M590 0 L574 44 L604 86 L566 140"/>
        <path class="b b4" d="M70 60 L110 128 L84 186 L138 262"/>
        <path class="b b5" d="M1140 90 L1102 150 L1128 214 L1078 292"/>
    </svg>
    <div class="nq-orb" aria-hidden="true">
        <div class="nq-orb-ring"></div>
        <div class="nq-orb-ring is-two"></div>
        <div class="nq-orb-ball"><img src="/brand/nq-emblem.svg" alt="" width="108" height="122"></div>
    </div>
    <div class="nq-stage-copy">
        <p class="nq-kicker">Say hello to a small team.</p>
        <h1><span class="nq-nb">Enterprise-grade</span> network.<br><span class="nq-nb">Small-business</span> prices.</h1>
    </div>
    <div class="nq-stage-set" role="group" aria-roledescription="carousel" aria-label="Netquor products" onmouseenter={() => (hold = true)} onmouseleave={() => (hold = false)} onfocusin={() => (hold = true)} onfocusout={() => (hold = false)}>
        <div class="nq-stage-floor" aria-hidden="true"></div>
        <div class="nq-panels" aria-live={paused || hold ? "polite" : "off"}>
            {#each shown as p, k (p.name)}
                <a class="nq-panel {k === 1 ? 'is-center' : 'is-side'}" href={p.href} tabindex={k === 1 ? 0 : -1} aria-hidden={k === 1 ? undefined : "true"}>
                    {#if p.img}<img class="nq-panel-img" src="/brand/hero/{p.img}.jpg" alt="" loading="lazy" decoding="async">{/if}
                    <i class="bi bi-{p.icon}" aria-hidden="true"></i>
                    <strong>{p.name}</strong>
                    <em>{p.line}</em>
                    <span class="nq-panel-go">Learn more</span>
                </a>
            {/each}
        </div>
        <div class="nq-stage-ctl">
            <button type="button" class="nq-ctl" aria-label="Previous product" onclick={() => (i = (i - 1 + n) % n)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
            <button type="button" class="nq-ctl" aria-label={paused ? "Play product rotation" : "Pause product rotation"} aria-pressed={paused} onclick={() => (paused = !paused)}><svg viewBox="0 0 16 16" aria-hidden="true">{#if paused}<path class="f" d="M5 3v10l8-5z"/>{:else}<path class="f" d="M4 3h3v10H4zM9 3h3v10H9z"/>{/if}</svg></button>
            <button type="button" class="nq-ctl" aria-label="Next product" onclick={() => (i = (i + 1) % n)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
            <span class="nq-ctl-count">{String(i + 1).padStart(2, "0")} / {n}</span>
        </div>
    </div>
    <div class="container nq-stage-foot">
        <p class="nq-manifesto"><b>We look after the network, the devices and the calls.</b> A shop owner should not also be the night-shift IT department. Prices are published on this page, most plans are month to month, and the network is our own, AS403008.</p>
        <div class="nq-stage-actions">
            <a class="nq-pill nq-pill-light" href="#contact">Talk to us</a>
            <a class="nq-pill nq-pill-ghost" href="#apps">See what we run</a>
        </div>
        <ul class="nq-paths" aria-label="Where to start">
            <li>For labs: <a href="#homelab">routable IPs</a></li>
            <li>For missed calls: <a href="#phone">Netquor Phone, in early access</a></li>
            <li>For buildings: <a href="/digitalaccess.html">Digital Access</a></li>
            <li>For resale and referrals: <a href="/partners.html">partner with us</a></li>
        </ul>
    </div>
</header>
