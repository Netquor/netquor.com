<script lang="ts">
    // The two calculators. The markup is server-rendered with empty outputs, as in the legacy page; cost-calc.js (pure math, loaded by the route) and the wiring in calculators.ts fill them in after hydration.
    import { onMount } from "svelte";
    import { initCostCalcs } from "./calculators";

    onMount(() => initCostCalcs(document));
</script>

<section class="nq-section" id="calculators">
    <div class="container">
        <div class="nq-section-head nq-cost-head">
            <svg class="nq-costart" viewBox="0 0 220 190" aria-hidden="true" focusable="false">
                <g class="stack">
                    <path d="M54 150 v10 a46 14 0 0 0 92 0 v-10"/><ellipse cx="100" cy="150" rx="46" ry="14"/>
                    <path d="M54 134 v10 a46 14 0 0 0 92 0 v-10"/><ellipse cx="100" cy="134" rx="46" ry="14"/>
                    <path d="M54 118 v10 a46 14 0 0 0 92 0 v-10"/><ellipse cx="100" cy="118" rx="46" ry="14"/>
                    <path d="M54 102 v10 a46 14 0 0 0 92 0 v-10"/><ellipse cx="100" cy="102" rx="46" ry="14"/>
                    <text x="100" y="108" text-anchor="middle" class="sign">$</text>
                </g>
                <g class="drip d1"><circle cx="160" cy="70" r="10"/><text x="160" y="75" text-anchor="middle" class="sign sm">$</text></g>
                <g class="drip d2"><circle cx="186" cy="96" r="8"/><text x="186" y="100" text-anchor="middle" class="sign sm">$</text></g>
                <g class="drip d3"><circle cx="30" cy="84" r="8"/><text x="30" y="88" text-anchor="middle" class="sign sm">$</text></g>
                <path class="drain" d="M100 80V40m-8 8 8-8 8 8"/>
            </svg>
            <p class="nq-eyebrow">Calculators</p>
            <h2>What it <span class="nq-mark">costs you</span></h2>
            <p class="text-muted">Enter your own numbers. Every figure comes from what you enter, and nothing leaves your browser. We add only our own list prices so you can set them side by side.</p>
        </div>
        <div class="nq-calcs">
            <form class="nq-calc" id="dev-calc" autocomplete="off" aria-labelledby="dev-title">
                <h3 id="dev-title"><svg class="nq-cicon" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path class="hand h1" d="M16 16V8"/><path class="hand h2" d="M16 16l5 3"/></svg>Device setup and sign-ins</h3>
                <p class="nq-calc-sub">How much of your week goes to setting up devices, installing apps and answering "what is the password?"</p>
                <div class="nq-fields">
                    <label>New devices a year<input id="d-new" type="number" min="0" inputmode="numeric"></label>
                    <label>Hours to set up one<input id="d-hrs" type="number" min="0" step="0.5" inputmode="decimal"></label>
                    <label>App or setting requests a week<input id="d-chg" type="number" min="0" inputmode="numeric"></label>
                    <label>Minutes each<input id="d-chgm" type="number" min="0" inputmode="numeric"></label>
                    <label>Password and sign-in asks a week<input id="d-sig" type="number" min="0" inputmode="numeric"></label>
                    <label>Minutes each<input id="d-sigm" type="number" min="0" inputmode="numeric"></label>
                    <label>What an hour of your time is worth ($)<input id="d-rate" type="number" min="0" inputmode="decimal"></label>
                    <label>Macs you manage<input id="d-macs" type="number" min="0" inputmode="numeric"></label>
                    <label>iPhones and iPads<input id="d-devs" type="number" min="0" inputmode="numeric"></label>
                </div>
                <button type="button" class="nq-linkbtn" data-example="dev">Use example numbers</button>
                <div id="dev-out" class="nq-calc-out" aria-live="polite"></div>
            </form>
            <form class="nq-calc" id="miss-calc" autocomplete="off" aria-labelledby="miss-title">
                <h3 id="miss-title"><svg class="nq-cicon" viewBox="0 0 32 32" aria-hidden="true"><path class="hs" d="M9 8h4l2 5-3 2a13 13 0 0 0 6 6l2-3 5 2v4a2.500 2.500 0 0 1-2.500 2.500C14 26.500 6.500 19 6.500 10.500A2.500 2.500 0 0 1 9 8z"/><path class="x" d="M20 5l6 6m0-6-6 6"/></svg>Missed calls</h3>
                <p class="nq-calc-sub">A call you do not answer can be a job that goes to another company.</p>
                <div class="nq-fields">
                    <label class="wide">What a typical job is worth ($)<input id="m-val" type="number" min="0" inputmode="decimal"></label>
                    <label>Calls you miss a week<input id="m-miss" type="number" min="0" inputmode="numeric"></label>
                    <label>Of those, jobs you lose<input id="m-jobs" type="number" min="0" inputmode="numeric"></label>
                </div>
                <button type="button" class="nq-linkbtn" data-example="miss">Use example numbers</button>
                <div id="miss-out" class="nq-calc-out" aria-live="polite"></div>
            </form>
        </div>
    </div>
</section>
