# Personal website

**Prepared context update, 8 December 2026:** local website source and explicit decisions in the portfolio build chat were reviewed. The current local candidate is liked by the owner. This note is prepared for the next authorized update to `xabierfr/second-brain/builds/personal-website.md`; neither the website nor this note was pushed in this pass. Production equivalence remains unverified.

## Purpose

A general place to show completed projects, ideas and favourite books. Potential employers are part of the audience, but this is not primarily a recruitment page. Preserve the owner’s conversational voice and approved copy.

## Code and operation

Public code repository: [xabierfr.com](https://github.com/xabierfr/xabierfr.com). The newer local candidate is the `portfolio-divider` folder associated with Codex chat `01a0e212-f360-7073-a111-30cb6adaca80` (“xabierfr portfolio work”). Its name is historical; the decorative divider was removed. Do not overwrite this candidate from an older repository checkout.

The candidate is static HTML, CSS and JavaScript, with no build step. Run `python -m http.server 8767 --bind 127.0.0.1` from its directory. Homepage: http://127.0.0.1:8767/ . Separate phase-space study: http://127.0.0.1:8767/phase-motion.html . A preview URL works only while its local server is running.

The local repository documentation, `README.md` and `docs/WEBSITE-CONTEXT.md`, holds detailed design values, file responsibilities, source provenance and recovery instructions. Carry those files into the next website update. Once published, prefer that canonical implementation guide rather than duplicating it here. The full guide’s public URL would be `https://github.com/xabierfr/xabierfr.com/blob/main/docs/WEBSITE-CONTEXT.md`; it was not verified published when this note was prepared.

## Approved design and interaction

The homepage order is welcome/contact introduction, Projects, Throw-Away Thoughts, Reading list. Use the existing off-white surface and system sans-serif typography. Keep generous, consistent section gaps. The welcome heading is larger than all section headings, which share a size. A 16px introductory paragraph sits in a narrow centred block. A compact 15px email/LinkedIn link row follows it; this replaces the earlier longer contact paragraph. Links use the existing typography and simple thin underlines, with no icons. The opening composition should leave a small part of the project cards visible without clipping introductory text on smaller screens.

Projects use three cards per desktop row, simple black figurative artwork, and blue Pecan/red Ayuda/yellow Tributo backgrounds. Four columns and one large project per row were tried; three was selected. Hover lifts a card once toward the upper left while its illustration moves through held stop-motion poses. Preserve the resting artwork, connected limbs and stable proportions. Do not reintroduce whole-image jiggles, the rejected doodles, a decorative colour transition, the pink divider or an Explore Projects arrow. Project interiors retain their established editorial design and approved copy.

TAT means Throw-Away Thought. Use one realistic white crumpled paper ball, with lift on hover and no spin. Opening unfolds the same paper into a full-screen white reading surface with consistent material and no colour flash. The article copy is temporary and contains no photographs. This replaces the earlier magazine concept.

The reading shelf is now implemented locally: one horizontal row, no visible Pantheon/Tier 2 division, realistic varied spines and subtle leans. Captions remain level and books open review placeholders with the retained book motion. Include only Pantheon and Tier 2, not prospective reading-list books or non-book resources. There are 22 entries locally; the three-volume Calvin and Hobbes set is one review entry.

## Preserved phase-space exploration

Keep this separate from the selected homepage illustrations. The owner values its visual appeal for a possible future use. Each image shows a fixed attractor silhouette with a moving highlight along its trajectory, not an entire rotating thumbnail. Study order: Pecan/Lorenz, Tributo/Rössler, Ayuda/Thomas. Use matching blue/yellow/red backgrounds and white lines for all three, superseding the black-on-yellow comparison.

Motion starts only on hover, with keyboard focus as an accessible equivalent, and pauses on exit. Idle load is static. Respect reduced motion and document visibility. Speeds are 200/280/280 sampled points per second; Lorenz is intentionally slower. These are mathematical visual studies, not visualizations of product data. Preserve the sampled trajectory JSON, renderer and study HTML together.

## Sources and maintenance

Baseline reading metadata: [Books collections](https://github.com/xabierfr/second-brain/blob/main/books/COLLECTIONS.md), inspected 8 December but still dated 5 December. Later explicit updates in [books 1](https://chatgpt.com/c/6b073490-06d8-83ed-affc-bb57de298085) govern: Wherever You Go, There You Are and The Snowball enter Tier 2; The Complete Calvin and Hobbes is Pantheon number five; Be Useful moves to Tier 2; Surely You’re Joking, Mr. Feynman! and Thinking in Bets enter Tier 2. Keep the shelf’s metadata and DOM order aligned because reviews currently bind by index. No automatic synchronization was added.

The earlier website index note dated 6 December treated books as a possible future addition. That remains a statement about the older inspected snapshot; the newer local candidate now contains the reading shelf. Do not infer deployment from local implementation.

## Verification and recovery

New spine illustrations were visually inspected; collection counts, unique keys, DOM/data ordering, asset presence, local serving and JavaScript syntax were checked. Browser flow validation was unavailable because the desktop helper failed to start with an invalid-directory error. No production deployment or CI run was verified.

Work stays local until the owner authorizes publication. Before the next push, compare the actual candidate with the website checkout, preserve hosting files, include required assets and implementation context, then verify the deployed result. Reconcile this prepared note with the current remote Builds note rather than overwriting newer evidence. The site preview folder is not a dedicated Git checkout; never stage its ancestor directory. Do not include private chats or generation/QA files in the public site.
