<script lang="ts">
    import Price from "#lib/components/Price.svelte";
    import CallDemo from "./CallDemo.svelte";
</script>

<section class="nq-feature" id="phone">
    <img class="nq-phone-bg" src="/brand/hero/phone-shop.jpg" alt="" loading="lazy" decoding="async">
    <div class="container">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <p class="nq-eyebrow">Netquor Phone &middot; early access</p>
                <h2 class="mb-4">A phone number that answers like a <span class="nq-mark">receptionist</span></h2>
                <p class="lead text-muted mb-4">When you are on a job or in a meeting, Netquor Phone picks up, helps the caller and tells you what they needed. It is also a full business phone system, so you can add people and desk phones as you grow.</p>
                <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="chip">Planned launch price from <Price key="phone.planned_launch.month" /> a month, not billed yet</span>
                    <span class="chip">First 100 partners keep their price for 24 months</span>
                    <span class="chip">Self-hosted option, terms at launch</span>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-3">
                    <a href="https://phone.netquor.com/start/" class="btn btn-primary-cyber btn-lg">Join early access</a>
                    <a href="https://phone.netquor.com/" class="btn btn-outline-info btn-lg">See how it works</a>
                </div>
                <p class="small text-muted mt-3 mb-0"><a href="https://phone.netquor.com/referrals/">Refer a business</a> that misses calls.</p>
            </div>
            <div class="col-lg-6">
                <CallDemo />
            </div>
        </div>
    </div>
</section>
