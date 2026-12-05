<script lang="ts">
    import { WHO } from "./data";

    const WHO_ICON: Record<string, string> = {
        "Solo owners and small shops": "person",
        "Dental and medical offices": "building",
        "Plumbing, HVAC and electrical": "tools",
        "Property managers": "buildings",
        "Homelabbers and students": "mortarboard",
        "Growing teams and larger organizations": "people",
    };
    const WHO_IMG: Record<string, string> = {
        "Solo owners and small shops": "shop",
        "Property managers": "property",
        "Homelabbers and students": "homelab",
        "Dental and medical offices": "dental",
        "Plumbing, HVAC and electrical": "trades",
        "Growing teams and larger organizations": "team",
    };
</script>

<section class="nq-section" id="who">
    <div class="container">
        <div class="nq-section-head">
            <p class="nq-eyebrow">Built for how you work</p>
            <h2>Start with the <span class="nq-mark">frustration</span></h2>
            <p class="text-muted">Pick the one that sounds like you. Each lists what usually goes wrong, then the Netquor products that help.</p>
        </div>
        <div class="nq-load" role="group" aria-label="One person doing three jobs, and what Netquor takes over">
            <div class="nq-load-col"><img class="nq-load-photo" src="/brand/hero/frustration.jpg" alt="" width="360" height="240" loading="lazy" decoding="async"><h3>Today</h3>
                <div class="nq-load-job"><i></i>IT and network<small>nights</small></div>
                <div class="nq-load-job"><i></i>Phones and lines<small>weekdays</small></div>
                <div class="nq-load-job"><i></i>Hosting and backups<small>weekends</small></div>
                <p class="nq-load-who">One person, no backup</p></div>
            <div class="nq-load-mid" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="#5eaaf0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 32h32l6-10 6 20 4-10"/><circle cx="56" cy="32" r="3" fill="#5eaaf0"/></svg></div>
            <div class="nq-load-col is-nq"><img class="nq-load-photo" src="/brand/hero/with-netquor.jpg" alt="" width="360" height="240" loading="lazy" decoding="async"><h3>With Netquor</h3>
                <div class="nq-load-job"><i></i>Network, SDN and VPN<small>us</small></div>
                <div class="nq-load-job"><i></i>Phone and Fleet<small>us</small></div>
                <div class="nq-load-job"><i></i>Hosting<small>us</small></div>
                <p class="nq-load-who">Same person, one team to call</p></div>
        </div>
        <div class="nq-who-grid">
                {#each WHO as w (w.title)}
                <article class="nq-who">
                    {#if WHO_IMG[w.title]}<img class="nq-who-photo" src="/brand/hero/{WHO_IMG[w.title]}.jpg" alt="" loading="lazy" decoding="async">{/if}
                    <span class="nq-who-icon" aria-hidden="true"><i class="bi bi-{WHO_ICON[w.title] ?? 'building'}"></i></span>
                    <h3>{w.title}</h3>
                    <ul class="nq-pain">{#each w.pains as p (p)}<li>{p}</li>{/each}</ul>
                    <p class="nq-who-label">Start with</p>
                    <div class="nq-chips2">{#each w.chips as c (c.href + c.label)}<a href={c.href}>{c.label}</a>{/each}</div>
                    <a class="nq-who-cta" href={w.cta.href}>{w.cta.label}</a>
                </article>
                {/each}
            </div>
        </div>
    </section>
