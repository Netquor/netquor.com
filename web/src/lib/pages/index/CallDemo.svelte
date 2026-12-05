<script lang="ts">
    // A playable sample call, from the Netquor Phone site: pick a call, press play, and the transcript, flags and after-call summary follow the audio. The calls are scripted and the voices synthetic; the page says so. Audio loads only when played.
    import { onMount } from "svelte";
    import { DEMO_CALLS } from "./phoneDemo";

    const BARS = 64;
    let idx = $state(0);
    let t = $state(0);
    let playing = $state(false);
    let started = $state(false);
    let audio: HTMLAudioElement | undefined;
    let raf = 0;
    let linesEl: HTMLDivElement | undefined = $state();

    const call = $derived(DEMO_CALLS[idx]);
    const bars = $derived.by(() => {
        const p = call.peaks, n = Math.floor(p.length / BARS);
        return Array.from({ length: BARS }, (_, i) => {
            let m = 0;
            for (let k = 0; k < n; k++) m = Math.max(m, p[i * n + k] ?? 0);
            return Math.max(8, m);
        });
    });
    const shown = $derived(started ? call.lines.filter((l) => l.start <= t + 0.05) : call.lines.slice(0, 1));
    const done = $derived(started && t >= call.duration - 0.05);
    const live = $derived(call.lines.findIndex((l) => t >= l.start && t < l.end + 0.2));
    const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

    function tick() {
        if (audio) t = audio.currentTime;
        raf = requestAnimationFrame(tick);
    }
    function load() {
        audio?.pause();
        cancelAnimationFrame(raf);
        audio = new Audio(call.file);
        audio.preload = "none";
        audio.addEventListener("ended", () => { playing = false; t = call.duration; cancelAnimationFrame(raf); });
        audio.addEventListener("pause", () => { playing = false; cancelAnimationFrame(raf); });
        audio.addEventListener("play", () => { playing = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); });
    }
    function toggle() {
        if (!audio) load();
        if (playing) { audio!.pause(); return; }
        if (done) { audio!.currentTime = 0; t = 0; }
        started = true;
        audio!.play().catch(() => (playing = false));
    }
    function pick(i: number) {
        if (i === idx) return;
        audio?.pause();
        cancelAnimationFrame(raf);
        audio = undefined;
        idx = i; t = 0; playing = false; started = false;
    }
    function seek(e: MouseEvent | KeyboardEvent) {
        if (!audio) load();
        const el = e.currentTarget as HTMLElement;
        let f: number;
        if (e instanceof MouseEvent) { const r = el.getBoundingClientRect(); f = (e.clientX - r.left) / r.width; }
        else { f = t / call.duration + (e.key === "ArrowRight" ? 0.05 : e.key === "ArrowLeft" ? -0.05 : 0); }
        f = Math.min(1, Math.max(0, f));
        started = true;
        audio!.currentTime = f * call.duration;
        t = audio!.currentTime;
    }
    $effect(() => { shown.length; if (linesEl && started) linesEl.scrollTo({ top: linesEl.scrollHeight, behavior: "smooth" }); });
    onMount(() => () => { audio?.pause(); cancelAnimationFrame(raf); });
</script>

<div class="nq-call" aria-label="Sample call, scripted">
    <div class="nq-call-head">
        <span class="nq-call-dot" class:on={playing}></span>
        <span class="nq-call-who">{call.who}</span>
        <span class="nq-call-meta">{call.meta}</span>
    </div>
    <div class="nq-call-tabs" role="group" aria-label="Sample calls">
        {#each DEMO_CALLS as c, i (c.id)}<button type="button" class:active={i === idx} aria-pressed={i === idx} onclick={() => pick(i)}>{c.tab}</button>{/each}
    </div>
    <div class="nq-call-lines" bind:this={linesEl} aria-live="polite">
        {#each shown as l, i (call.id + i)}
            <div class="nq-call-line" class:ai={l.who === "ai"} class:now={playing && live === i}>
                <span class="role">{l.who === "ai" ? "Netquor" : "Caller"}</span>
                <span class="txt">{l.text}</span>
                {#if l.chips.length}<span class="chips">{#each l.chips as [label, tone] (label)}<span class="chip {tone ?? ''}">{label}</span>{/each}</span>{/if}
            </div>
        {/each}
    </div>
    <div class="nq-call-sum" class:full={done}>
        <span class="lab">After the call</span>
        {#if done}
            <p><b>{call.summary.head}</b> {call.summary.body}</p>
            <p class="sent">{call.summary.sent}</p>
        {:else}
            <p>A short summary and any action items appear here when the call ends.</p>
        {/if}
    </div>
    <div class="nq-call-player">
        <button type="button" class="nq-call-play" onclick={toggle} aria-label={playing ? "Pause the sample call" : "Play the sample call with sound"}>
            <svg viewBox="0 0 16 16" aria-hidden="true">{#if playing}<path d="M4 3h3v10H4zM9 3h3v10H9z"/>{:else}<path d="M5 3v10l8-5z"/>{/if}</svg>
            <span>{playing ? "Pause" : done ? "Replay" : "Play with sound"}</span>
        </button>
        <div class="nq-call-wave" role="slider" tabindex="0" aria-label="Position in the call" aria-valuemin="0" aria-valuemax={Math.round(call.duration)} aria-valuenow={Math.round(t)} onclick={seek} onkeydown={(e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); seek(e); } }}>
            {#each bars as h, i (i)}<i style="height:{h}%" class:p={i / BARS <= t / call.duration}></i>{/each}
        </div>
        <span class="nq-call-time">{fmt(t)} / {fmt(call.duration)}</span>
    </div>
    <p class="nq-call-note">Sample call, scripted. The voices are synthetic. Netquor Phone is in early access, and real calls use the voice you choose.</p>
</div>

<style>
    .nq-call { max-width: 520px; margin-inline: auto; background: linear-gradient(180deg, rgba(34, 42, 54, .78), rgba(22, 28, 38, .78)); border: 1px solid rgba(94, 170, 240, .22); border-radius: 22px; box-shadow: 0 30px 80px -30px rgba(47, 143, 224, .45); overflow: hidden; }
    .nq-call-head { display: flex; align-items: center; gap: 10px; padding: 14px 20px; border-bottom: 1px solid var(--nq-line); font-size: .875rem; }
    .nq-call-dot { width: 9px; height: 9px; border-radius: 50%; background: #5b6676; flex: none; }
    .nq-call-dot.on { background: #4cc38a; box-shadow: 0 0 0 0 rgba(76, 195, 138, .6); animation: nq-callpulse 1.4s ease-out infinite; }
    .nq-call-who { font-weight: 600; color: var(--nq-ink); }
    .nq-call-meta { margin-left: auto; font-family: var(--nq-mono); font-size: .75rem; color: var(--nq-ink-3); }
    .nq-call-tabs { display: flex; flex-wrap: wrap; gap: 6px; padding: 12px 16px 4px; }
    .nq-call-tabs button { min-height: 36px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--nq-line-2); background: transparent; color: var(--nq-ink-2); font-size: .8125rem; cursor: pointer; transition: background .18s, color .18s, border-color .18s; }
    .nq-call-tabs button:hover { color: var(--nq-ink); border-color: rgba(94, 170, 240, .5); }
    .nq-call-tabs button.active { background: rgba(94, 170, 240, .16); border-color: rgba(94, 170, 240, .6); color: #cfe3f8; }
    .nq-call-lines { height: 250px; overflow-y: auto; padding: 12px 20px; display: flex; flex-direction: column; gap: 10px; scrollbar-width: thin; }
    .nq-call-line { display: grid; grid-template-columns: 62px 1fr; gap: 4px 10px; font-size: .9375rem; line-height: 1.45; color: var(--nq-ink-2); opacity: .75; animation: nq-linein .35s var(--nq-ease) both; }
    .nq-call-line.now { opacity: 1; color: var(--nq-ink); }
    .nq-call-line .role { font-family: var(--nq-mono); font-size: .6875rem; text-transform: uppercase; letter-spacing: .08em; color: var(--nq-ink-3); padding-top: 3px; }
    .nq-call-line.ai .role { color: #5eaaf0; }
    .nq-call-line .chips { grid-column: 2; display: flex; flex-wrap: wrap; gap: 6px; }
    .chip { font-size: .6875rem; padding: 2px 9px; border-radius: 999px; background: rgba(94, 170, 240, .14); color: #8ec4f5; }
    .chip.warn { background: rgba(224, 178, 90, .16); color: #e0b25a; }
    .chip.ok { background: rgba(76, 195, 138, .14); color: #4cc38a; }
    .nq-call-sum { margin: 0 16px; padding: 12px 14px; border-radius: 12px; border: 1px dashed var(--nq-line-2); font-size: .875rem; color: var(--nq-ink-3); transition: border-color .3s, background .3s; }
    .nq-call-sum.full { border-style: solid; border-color: rgba(94, 170, 240, .4); background: rgba(94, 170, 240, .08); color: var(--nq-ink-2); }
    .nq-call-sum .lab { display: block; font-family: var(--nq-mono); font-size: .6875rem; text-transform: uppercase; letter-spacing: .08em; color: #5eaaf0; margin-bottom: 4px; }
    .nq-call-sum p { margin: 0; line-height: 1.45; }
    .nq-call-sum b { color: var(--nq-ink); font-weight: 600; }
    .nq-call-sum .sent { margin-top: 4px; font-size: .75rem; color: var(--nq-ink-3); }
    .nq-call-player { display: flex; align-items: center; gap: 12px; padding: 14px 16px 6px; }
    .nq-call-play { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border: 0; border-radius: 999px; background: #2f8fe0; color: #06101a; font-weight: 600; font-size: .875rem; cursor: pointer; transition: background .18s, transform .18s; white-space: nowrap; }
    .nq-call-play:hover { background: #5eaaf0; transform: translateY(-2px); }
    .nq-call-play:active { transform: scale(.98); }
    .nq-call-play svg { width: 14px; height: 14px; fill: currentColor; }
    .nq-call-wave { flex: 1; display: flex; align-items: center; gap: 2px; height: 44px; cursor: pointer; border-radius: 8px; }
    .nq-call-wave i { flex: 1; min-width: 1px; border-radius: 2px; background: rgba(255, 255, 255, .22); transition: background .15s; }
    .nq-call-wave i.p { background: #5eaaf0; }
    .nq-call-time { font-family: var(--nq-mono); font-size: .75rem; color: var(--nq-ink-3); white-space: nowrap; }
    .nq-call-note { margin: 0; padding: 8px 20px 16px; font-size: .75rem; line-height: 1.5; color: var(--nq-ink-3); }
    @keyframes nq-callpulse { to { box-shadow: 0 0 0 9px rgba(76, 195, 138, 0); } }
    @keyframes nq-linein { from { opacity: 0; transform: translateY(8px); } }
    @media (max-width: 575.98px) { .nq-call-time { display: none; } .nq-call-lines { height: 230px; } }
    @media (prefers-reduced-motion: reduce) { .nq-call-line, .nq-call-dot.on, .nq-call-play { animation: none; transition: none; } }
</style>
