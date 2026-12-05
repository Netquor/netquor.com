<script lang="ts">
    // /spotlight.html, the North Dakota Tech Spotlight, drawn by ProgramPage from its data module. Kept out of search until the featured company has approved the feature (FEATURED.approved).
    import ProgramPage from "#lib/pages/programs/ProgramPage.svelte";
    import { FEATURED, spotlightPage } from "#lib/pages/spotlight/data.ts";
    import Seo from "#lib/components/Seo.svelte";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
    const page = $derived(spotlightPage());
</script>

<Seo origin={data.origin} canonical="/spotlight.html" title={page.meta.title} description={page.meta.description} robots={FEATURED.approved ? undefined : "noindex, nofollow"} />
<ProgramPage {page} />
