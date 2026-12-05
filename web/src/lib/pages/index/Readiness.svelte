<script lang="ts">
    import { COMPARE, READY } from "./data";
    import ReadyCard from "./ReadyCard.svelte";
</script>

<section class="nq-section" id="ready">
    <div class="container">
        <div class="nq-section-head nq-cost-head">
            <svg class="nq-costart nq-readyart" viewBox="0 0 220 190" aria-hidden="true" focusable="false">
                <g class="board">
                    <rect x="52" y="22" width="104" height="142" rx="10"/>
                    <rect x="82" y="12" width="44" height="20" rx="6"/>
                    <rect x="68" y="50" width="16" height="16" rx="4"/><path class="tick t1" d="M71 58l4 4 8-9"/><path d="M94 58h40"/>
                    <rect x="68" y="82" width="16" height="16" rx="4"/><path class="tick t2" d="M71 90l4 4 8-9"/><path d="M94 90h32"/>
                    <rect x="68" y="114" width="16" height="16" rx="4" class="gap"/><path d="M94 122h36" class="gapline"/>
                    <path d="M68 146h60" class="dim"/>
                </g>
                <g class="gauge">
                    <circle class="track" cx="168" cy="128" r="24"/>
                    <circle class="arc" cx="168" cy="128" r="24" pathLength="100"/>
                    <path class="gtick" d="M158 128l7 7 13-15"/>
                </g>
            </svg>
            <p class="nq-eyebrow">Readiness checklists</p>
            <h2>Is your business <span class="nq-mark">ready?</span></h2>
            <p class="text-muted">Four short checklists. Answer seven questions, see what is in place and what is missing, and get a plain next step for each gap. Free, private, and nothing leaves your browser.</p>
        </div>
        <div class="nq-ready-grid">
            {#each READY as c (c.href)}<ReadyCard card={c} />{/each}
        </div>
        <div class="nq-section-head nq-sub-head" id="compare">
            <h3 class="h4">How we compare, side by side</h3>
            <p class="text-muted">Real prices from each company's own page, checked on November 10, 2026, with an honest note under each table. Sometimes a competitor is cheaper, and we say so.</p>
        </div>
        <div class="nq-ready-grid nq-ready-grid-3">{#each COMPARE as c (c.href)}<ReadyCard card={c} />{/each}</div>
    </div>
</section>
