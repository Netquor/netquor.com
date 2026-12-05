// The copy of /spotlight.html: the North Dakota Tech Spotlight, drawn by ProgramPage. One featured company at a time; past features move to PAST. Every fact about a featured company comes from its own public site (SOURCED_ON says when it was read) or from the founder in writing. Do not add a quote, a logo or a claim the company has not approved.
//
// DRAFT: the page is not in pages.ts (so not in the sitemap), is noindex and has no nav or footer link. To publish: get the founder's written approval, set FEATURED.approved, add the path to pages.ts and link it from Nav.svelte and Footer.svelte.
import type { ProgramPageData } from "../programs/types";

/** The day the featured company's site was read for the facts below. */
export const SOURCED_ON = "December 4, 2026";

export const FEATURED = {
    name: "Galaxy Cloud Solutions",
    town: "Valley City",
    url: "https://galaxycloudsolutions.com/",
    /** true once the founder has approved the feature in writing. The route stays noindex until then. */
    approved: false,
} as const;

const NOMINATE = "mailto:hello@netquor.com?subject=North%20Dakota%20Tech%20Spotlight&body=Company%3A%0D%0AWebsite%3A%0D%0ATown%20in%20North%20Dakota%3A%0D%0AWhat%20it%20builds%20or%20sells%3A%0D%0AWho%20we%20should%20talk%20to%3A";

export const spotlightMeta = {
    slug: "spotlight",
    title: "North Dakota Tech Spotlight: Galaxy Cloud Solutions, Valley City | Netquor",
    description: "A regular feature on a tech company founded in North Dakota. This time: Galaxy Cloud Solutions, an independent VPS host in Valley City. Not paid, no referral fee.",
} as const;

export const spotlightPage = (): ProgramPageData => ({
    meta: spotlightMeta,
    hero: {
        image: "spotlight",
        eyebrow: "North Dakota Tech Spotlight",
        title: `${FEATURED.name}, ${FEATURED.town}`,
        lead: "Each feature covers one tech company started in North Dakota: what it sells, what it costs and who it is for. This time it is an independent hosting company that one person started in Valley City in April 2026.",
        primary: { href: FEATURED.url, label: "Visit Galaxy Cloud Solutions" },
        secondary: { href: "#nominate", label: "Nominate a company" },
        width: 900,
    },
    items: [
        {
            kind: "section", style: "padding-top: 24px;", width: 900,
            head: { eyebrow: "At a glance", title: "What they do" },
            blocks: [
                {
                    kind: "table",
                    head: ["", "Galaxy Cloud Solutions"],
                    rows: [
                        ["Based in", "Valley City, North Dakota"],
                        ["Started", "April 2026, by a founder who still runs it"],
                        ["What it sells", "KVM virtual private servers with dedicated memory and storage, full root access and SSH"],
                        ["Server plans", "Five plans from $5 to $65 a month, each at one flat monthly rate"],
                        ["If you do not want to run a server", "Managed website hosting at $40 a month, and website builds"],
                        ["Refunds", "Full refund within 3 days of the first payment"],
                    ],
                },
                { kind: "p", cls: "text-muted small mt-3", html: `Facts and prices are from <a href="${FEATURED.url}" rel="noopener">galaxycloudsolutions.com</a> as read on ${SOURCED_ON}. Check their site for current prices.` },
            ],
        },
        { kind: "rule" },
        {
            kind: "section", width: 900,
            head: { eyebrow: "Why we picked them", title: "Three things we noticed" },
            blocks: [{
                kind: "safe",
                items: [
                    { b: "The prices are published", p: "Every plan has a flat monthly price on the page, and the charge for extra bandwidth is stated. We publish our prices too, and we like to see it." },
                    { b: "One person answers for it", p: "The about page is signed by the founder, who says they started the company and still run it. Small is fine when you know who is on the other end." },
                    { b: "It is built here", p: "The servers run from Valley City, and the company calls that step one of a much longer plan. Their headline is about putting servers in orbit someday." },
                ],
            }],
        },
        { kind: "rule" },
        {
            kind: "section", id: "nominate", width: 900,
            head: { eyebrow: "How the spotlight works", title: "Nominate a North Dakota tech company" },
            blocks: [
                {
                    kind: "steps",
                    items: [
                        "<b>Email us a name.</b> Your own company or one you admire. It needs to be started in North Dakota and to build or sell technology.",
                        "<b>We ask five questions.</b> The founder answers by email and approves the feature before it goes up.",
                        "<b>We publish and share it.</b> One company at a time, with a link to their site. Earlier features stay on this page.",
                    ],
                },
            ],
        },
        {
            kind: "section", id: "faq", width: 900,
            head: { eyebrow: "Questions", title: "Common questions" },
            blocks: [{
                kind: "faq",
                items: [
                    { q: "Does a company pay to be featured?", a: "No. Nobody pays for a feature, and we earn nothing if you buy from a featured company. There is no referral fee in either direction." },
                    { q: "Is a feature an endorsement?", a: "No. We describe what the company says it sells, from its own site and its founder. We have not tested its service, so judge it for yourself." },
                    { q: "Do you feature companies that compete with you?", a: "Yes. Some of what a featured company sells may overlap with what we sell. A feature is about who is building technology in North Dakota." },
                    { q: "Who can be nominated?", a: "A company started in North Dakota that builds or sells technology: software, hosting, hardware, networks or services around them. Any town, any size." },
                    { q: "Can a company ask to be removed?", a: "Yes. Email us and we take the feature down." },
                ],
            }],
        },
        {
            kind: "section", style: "padding-top: 0;", width: 900,
            blocks: [{
                kind: "cta",
                cta: { title: "Know a company we should feature?", text: "Send the name, the town and a link. We read every nomination.", action: { href: NOMINATE, label: "Nominate by email" } },
            }],
        },
    ],
});
