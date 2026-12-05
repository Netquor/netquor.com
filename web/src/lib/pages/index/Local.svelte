<script lang="ts">
    import HalfPrice from "./HalfPrice.svelte";
</script>

<section class="py-5" id="local">
    <div class="container" style="max-width: 900px;">
        <div class="mb-5 pb-4 border-bottom border-white border-opacity-10" id="community">
            <p class="nq-eyebrow">Our commitment</p>
            <h2 class="fw-black mb-3">Small business first. Homelab always.</h2>
            <p class="text-muted">We serve small businesses across Fargo-Moorhead and the Midwest, and we are proud champions of the homelab community: the people who learn by building. We vouch for learning networking, security and programming, and we build our products so that what you learn on them works anywhere.</p>
            <div class="row g-3 mt-2">
                <div class="col-md-4"><div class="service-card p-4"><i class="bi bi-diagram-3 icon-accent mb-2"></i><h3 class="h5 fw-bold text-info">Networking</h3><p class="text-muted small mb-0">Routing, VLANs, BGP and WireGuard on standard, open tools like VyOS and Linux, so the skills carry to any network you touch.</p></div></div>
                <div class="col-md-4"><div class="service-card p-4"><i class="bi bi-shield-lock icon-accent mb-2"></i><h3 class="h5 fw-bold text-info">Security</h3><p class="text-muted small mb-0">Firewalls, VPNs, patching and backups, explained plainly. Ask us why we set something up the way we did. Questions are welcome.</p></div></div>
                <div class="col-md-4"><div class="service-card p-4"><i class="bi bi-code-square icon-accent mb-2"></i><h3 class="h5 fw-bold text-info">Programming</h3><p class="text-muted small mb-0">Our SDN and Fleet platforms have APIs you can script against, and our configs are plain text you can read, change and learn from.</p></div></div>
            </div>
            <h3 class="h5 fw-bold mt-5 mb-3">How we support it</h3>
            <div class="row g-3">
                <div class="col-md-6"><div class="service-card p-4"><i class="bi bi-mortarboard icon-accent mb-2"></i><h3 class="h5 fw-bold text-info">Student &amp; learner pricing</h3><p class="text-muted small mb-2">Students and people learning get <strong>half off the Homelab plan</strong>: a real routable IP and an IPv6 /56 for about <HalfPrice key="network.from.month" /> a month. Email us from a school address, or tell us what you are studying.</p><a class="small text-info text-decoration-none" href="mailto:hello@netquor.com?subject=Student%20or%20learner%20pricing">Ask about it <i class="bi bi-arrow-right"></i></a></div></div>
                <div class="col-md-6"><div class="service-card p-4"><i class="bi bi-discord icon-accent mb-2"></i><div class="d-flex justify-content-between align-items-start"><h3 class="h5 fw-bold text-info">Fargo-Moorhead Homelab community</h3><span class="badge rounded-pill bg-info bg-opacity-10 text-info border border-info border-opacity-25">coming soon</span></div><p class="text-muted small mb-0">A Discord for homelabbers in the Fargo-Moorhead area: share builds, ask questions, swap parts and learn from each other. Opening soon.</p></div></div>
                <div class="col-md-6"><div class="service-card p-4"><img src="/allsource-icon.svg" alt="" width="34" height="34" class="d-block mb-3" style="border-radius: 8px;"><h3 class="h5"><span>All Source Hosting</span></h3><p class="text-muted small mb-2">Our community marketplace for homelabs. Turn spare Proxmox capacity into income (hosts keep 88% of every payment), or rent a VM from a certified local lab instead of a big cloud. The host agent is open source, so you can read it before you run it.</p><a class="small text-info text-decoration-none" href="https://www.allsourcehosting.com/" target="_blank" rel="noopener">Explore the marketplace <i class="bi bi-box-arrow-up-right"></i></a></div></div>
                <div class="col-md-6"><div class="service-card p-4"><i class="bi bi-cloud-haze2 icon-accent mb-2"></i><h3 class="h5 fw-bold text-info">Local Cloud partners</h3><p class="text-muted small mb-2">Starting a colo or local hosting business? Find a partner and host on All Source Hosting as a Local Cloud. Netquor helps sponsor, and can provide an ASN and arrange an IP lease or assignment. We want to build an open distributed cloud, one city at a time.</p><a class="small text-info text-decoration-none" href="mailto:hello@netquor.com?subject=Local%20Cloud%20partner">Partner up <i class="bi bi-arrow-right"></i></a></div></div>
            </div>
        </div>
        <p class="nq-eyebrow">Local to Fargo and the Midwest</p>
        <h2 class="fw-black mb-3">Technology partner for Fargo-Moorhead and the Midwest</h2>
        <p class="text-muted">Netquor Technologies is a Fargo, North Dakota company. We design and run business networks on <strong>Ubiquiti UniFi</strong> and <strong>VyOS</strong>, host and virtualize servers, connect sites with <strong>WireGuard</strong> VPN and software-defined networking, and manage Mac, iPhone and iPad fleets with <strong>Netquor Fleet MDM</strong>. We work with small businesses, property managers, schools and offices in Fargo, West Fargo, Moorhead, across North Dakota, Minnesota and South Dakota, and remotely anywhere in the Midwest.</p>
        <p class="small"><a href="/fargo-moorhead.html">Fargo-Moorhead: what we do here, and who sells business internet in the area</a></p>
        <div class="nq-origin">
            <img src="/brand/story/first-unifi-and-pis.webp" width="1200" height="900" loading="lazy" alt="A UniFi gateway and switch on a desk, patched with white cables, next to two stacked Raspberry Pis">
            <img src="/brand/story/home-rack.webp" width="1000" height="1334" loading="lazy" alt="A wall-mounted rack with a UniFi switch, patch panel and gateway, a Plane Finder receiver and a UniFi network video recorder, lit pink">
            <p>Netquor started on a desk with a UniFi switch and two Raspberry Pis, and grew into a rack and its own network. <a href="/story.html">Read how it started</a>.</p>
        </div>
        <ul class="nq-local-links" aria-label="Products and services">
            <li><a href="/sdn.html">Netquor SDN</a></li>
            <li><a href="/network.html">Network Solutions</a></li>
            <li><a href="/vpn.html">Netquor VPN</a></li>
            <li><a href="/fleet.html">Netquor Fleet MDM</a></li>
            <li><a href="https://phone.netquor.com/">Netquor Phone</a></li>
            <li><a href="/homeassistant.html">Hosted Home Assistant</a></li>
            <li><a href="/digitalaccess.html">Digital Access</a></li>
            <li><a href="https://www.allsourcehosting.com/" target="_blank" rel="noopener">All Source Hosting</a></li>
        </ul>
    </div>
</section>
