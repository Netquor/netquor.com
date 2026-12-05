<!-- Numbered problems and what Netquor runs for each. Every row links to its product page; the numerals fill in on hover. Only facts already on the site. -->
<script lang="ts">
    const ICONS = [
        `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="38" width="44" height="12" rx="3"/><path d="M18 44h.01M25 44h.01M32 44h.01"/><path d="M32 38v-8"/><circle cx="32" cy="29" r="1.6" class="dot"/><path class="a1" d="M26 24a8.5 8.5 0 0 1 12 0"/><path class="a2" d="M21 18a15.5 15.5 0 0 1 22 0"/><path class="a3" d="M16 12a22.5 22.5 0 0 1 32 0"/></svg>`,
        `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 47h48l-4 6H12z"/><g class="lid"><rect x="14" y="13" width="36" height="28" rx="2.5"/><path d="m26 27 4.5 4.5L39 22"/></g></svg>`,
        `<svg viewBox="0 0 64 64" aria-hidden="true"><path class="hs" d="M17 14h9l4 11-6 4a26 26 0 0 0 12 12l4-6 11 4v9a5 5 0 0 1-5 5C27 53 12 38 12 19a5 5 0 0 1 5-5z"/><path class="w1" d="M42 14a12 12 0 0 1 8 8"/><path class="w2" d="M42 6a20 20 0 0 1 16 16"/></svg>`,
        `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 7 11 15v15c0 13 8.5 22 21 27 12.500-5 21-14 21-27V15z"/><rect x="23" y="31" width="18" height="13" rx="2.5"/><path class="sh" d="M27 31v-4.500a5 5 0 0 1 10 0V31"/></svg>`,
        `<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="pulse" cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="14"/><ellipse cx="32" cy="32" rx="6" ry="14"/><path d="M18 32h28"/><circle class="dot" cx="32" cy="32" r="2.200"/></svg>`,
        `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="17" y="7" width="30" height="50" rx="4"/><circle class="k k1" cx="26" cy="20" r="2.200"/><circle class="k k2" cx="32" cy="20" r="2.200"/><circle class="k k3" cx="38" cy="20" r="2.200"/><circle class="k k4" cx="26" cy="29" r="2.200"/><circle class="k k5" cx="32" cy="29" r="2.200"/><circle class="k k6" cx="38" cy="29" r="2.200"/><circle class="k k7" cx="26" cy="38" r="2.200"/><circle class="k k8" cx="32" cy="38" r="2.200"/><circle class="k k9" cx="38" cy="38" r="2.200"/><path d="M26 48h12"/></svg>`,
    ];
    const ROWS = [
        { n: "01", problem: "Nobody owns the network.", fix: "Netquor SDN designs, hosts and monitors Ubiquiti and VyOS networks for you.", href: "/sdn.html", go: "Learn more" },
        { n: "02", problem: "New Macs and iPhones eat your week.", fix: "Netquor Fleet enrolls and sets up Mac, iPhone and iPad for you.", href: "/fleet.html", go: "Learn more" },
        { n: "03", problem: "The phone rings while you are with a customer.", fix: "Netquor Phone answers, takes a message and tells you what each caller needed. Early access.", href: "https://phone.netquor.com/", go: "Learn more" },
        { n: "04", problem: "Remote access is a patchwork.", fix: "Netquor VPN is a local WireGuard VPN, from 25 Mbps to 1 Gbps.", href: "/vpn.html", go: "Learn more" },
        { n: "05", problem: "Your ISP put you behind CGNAT.", fix: "Network Solutions gives you a routable IPv4 address and an IPv6 /56 over WireGuard.", href: "/network.html", go: "Learn more" },
        { n: "06", problem: "Keys and doors across a building.", fix: "Digital Access handles building entry without the key swaps.", href: "/digitalaccess.html", go: "Learn more" },
    ];
</script>

<section class="nq-rows" id="rows" aria-labelledby="nq-rows-h">
    <div class="container">
        <div class="nq-section-head">
            <p class="nq-eyebrow">What we take on</p>
            <h2 id="nq-rows-h">Six things that stop being <span class="nq-mark">your problem</span></h2>
        </div>
        <ol class="nq-rowlist">
            {#each ROWS as r, idx (r.n)}
            <li>
                <a href={r.href}>
                    <span class="nq-rown" aria-hidden="true">{r.n}</span>
                    <span class="nq-rowtext"><h3>{r.problem}</h3><p>{r.fix}</p></span>
                    <span class="nq-rowicon" aria-hidden="true">{@html ICONS[idx]}</span>
                    <span class="nq-rowgo">{r.go} <span aria-hidden="true">&rarr;</span></span>
                </a>
            </li>
            {/each}
        </ol>
    </div>
</section>
