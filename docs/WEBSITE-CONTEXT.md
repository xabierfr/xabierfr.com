## Ayuda copy release, December 11, 2026

The author approved the edited Ayuda review (writing block 78326). The page now follows the origin, SMS prototype, Foundry prototype, operating workflow and closing narrative. Retain the author’s final wording, including the five-second average, simulated geolocation, capability filtering before scoring, and closing safety sentence. The map/caption, 75× banner, demo and dropdown explanations are preserved; status labels are DEPLOYED/AVAILABLE and “penalise” is spelled “penalize.” The demo appears immediately before “How it works.” This release changes Ayuda only. Separate local Pecan, essay and Tributo-video-control edits are not included.

## Follow-up release approved, December 10, 2026

The author now authorized pushing all follow-up local changes to the live website. This supersedes the local-only status below for this snapshot; later changes still require authorization. Greeting is “hi there!” with a further roughly 17% size increase and 17px introductory copy. Hover/focus on the white paper ball exposes the full essay title in a bold, wrapping caption constrained to the viewport. The photograph above Tributo results, white six-pose paper opening, matching essay-heading width and disclaimer are included. Ayuda and Tributo narrative revisions remain future author work, not part of this release.

## Unpublished local follow-up, December 10, 2026

After release `254e421`, the author requested local-only changes: homepage heading “hi there”; intro starts “My name is Xabi”; paper opening replaced with six held photographic poses over about 1.32 seconds. `paper-take.js` uses `assets/tat-unfold-six-poses.png` (3 columns × 2 rows, transparent PNG). Frame zero retains the original white-filtered ball; frames 1–5 use physically opened paper poses. There is no mesh distortion, fold interpolation or text crossfade. The reader stays flat and clean after opening. Image unavailable or reduced-motion preference opens the reader immediately. Closing during opening cancels the animation and restores scrolling/focus.

The sprite was generated with the built-in image tool from the existing paper-ball reference: six photographic stages of one white paper ball physically decrumpling into a flat sheet, consistent fold structure, transparent background. A second background-extraction pass preserved the six poses and removed surrounding haze. Original generated images remain outside the project; the final transparent sprite is copied into assets. The live GitHub checkout remains unchanged during this follow-up.

American-spelling audit was repeated across all editable site JS/HTML, including project narratives, essay and book takeaways. No listed British variants remain. Source URLs, proper names, external document captures and the archived original essay are preserved.

The supplied Tributo photograph is now copied unchanged to `assets/tributo-presentation.jpg` and displayed uncropped immediately above “Hackathon results,” with a full-size link. The greeting is now “hi there!”. The essay heading and prose share a 960px maximum width. Photographic unfolding poses use a grayscale/brightness filter to keep the paper white without altering the six held poses. These follow-up changes remain local and unpublished.

## Current release status, December 10, 2026

The author authorized publishing the complete local version to `xabierfr/xabierfr.com`, superseding earlier local-only restrictions for this snapshot. Future edits still require explicit publication authorization. The following historical notes document the design’s evolution; later approvals supersede earlier trials.

Current behavior: three project cards; completed Pecan/Ayuda/Tributo readers; one white TAT ball opening the AI and Chaos essay with three figures and two endnotes; 22 books with hover/tap takeaways; separate hover-only, white-trail phase-space study. The ground-truth list is visibly inset (90px desktop, 50px mobile). Prose width is 960px. Final approved essay changes use “can now discover equations,” remove the “AI is beginning…” sentence, and replace the “Combine this…” lead-in with “Perhaps…”.

American English spelling is used for site copy. Preserve original wording otherwise. External URLs, book titles, proper names and the archived essay submission are not rewritten. The original supplied pyramid PNG is retained intact; `ai-chaos-inflation-pyramid-us.svg` wraps it with American spelling labels (“Labor” and “Aging”) for the displayed figure and full-size link.

# Personal website design and build context

Recorded 8 December 2026 from the owner’s decisions in this build chat and inspected local source. This is a continuation guide for preserving the current design, not a claim of production deployment. The owner likes the current direction; future changes should have a clear purpose.

## Purpose and publication

The site is a personal place for projects, thoughts and books. Potential employers are part of the audience, but it is not primarily a recruitment landing page. Keep the owner’s conversational tone and exact approved copy. Do not shorten or rewrite it merely to solve layout problems; propose cuts for the owner to decide.

Work remains local unless the owner explicitly requests a GitHub push or publication. A request to prepare documentation for the next update does not itself authorize deployment. The public code repository is https://github.com/xabierfr/xabierfr.com . The separate private knowledge base is https://github.com/xabierfr/second-brain . Publishing the website and updating the knowledge base are distinct actions.

Current local candidate: `portfolio-divider` in the local visualization workspace for this chat. Preview: http://127.0.0.1:8767/ . The folder name is historical: the decorative divider has been removed. Older `portfolio-magazines` copies and the public repository may lack newer local work. Compare before replacing or publishing anything. This preview folder is not a dedicated Git checkout; do not stage an ancestor directory or assume `git status` refers only to the site.

## Page order and visual language

1. Welcome heading, one centred introduction paragraph, then a compact email/LinkedIn link row.
2. Projects: Pecan, Ayuda, Tributo.
3. Throw-Away Thoughts (TAT): one paper ball with temporary article content.
4. Reading list: a single horizontal shelf of favourite books, with individual review openings.

Use the existing system sans-serif stack, off-white background, restrained black and grey typography, and generous whitespace. Do not introduce a separate hero colour block, extra display font or decorative divider. Section headings share one responsive type rule. The welcome heading must remain clearly larger than the section headings.

The opening should show the welcome, introduction and contact links, plus a small glimpse of the project artwork. The heading should feel closer to a quarter of the viewport height than to the top edge. This is an aesthetic target, not a reason to crop text on a short screen. Let content grow naturally when it cannot fit; do not force two-line paragraphs on phones.

Current layout values in `sketches.css`:
- Welcome heading: `clamp(84px,8.4vw,120px)`; on screens up to 600px, `clamp(60px,14vw,84px)`.
- Introduction block: maximum 660px, with 16px introductory text at line-height 1.5. Target roughly two lines at desktop width; system fonts, zoom and viewport width can change wrapping. A centred 15px email/LinkedIn link row follows with 24px top spacing, 32px horizontal gap and wrapping on narrow screens. Links have restrained 1px underlines, no icons or extra contact sentence.
- Shared section gap: `clamp(120px,18svh,180px)`, applied above Projects, TAT and Reading list. Outgoing section bottom padding is removed so gaps do not accumulate.
- Intro minimum height: `calc(100svh - var(--section-gap) - 195px)`; mobile uses 155px instead. The intro uses bottom alignment, 32px top padding and a responsive internal gap. These values jointly control the visible project glimpse. Increasing the minimum height moves both the intro content and following Projects down. Do not adjust a gap in isolation and claim that the first-screen composition is preserved.
- Section headings: `clamp(42px,6vw,72px)`, weight 400, line-height 1.08; mobile `clamp(36px,9vw,54px)`. A shared `--section-content-gap:63px` controls the heading-to-content distance across Projects, TAT and Reading list. Remove extra project/shelf top padding and shelf top margin rather than adding them to this gap. Shelf slots are 328px high, matching the tallest 410 × 0.8px spine; shorter books remain aligned on the same baseline.

Retain the email and LinkedIn links at the top, directly after the introduction. The owner removed the longer contact paragraph. There is no bottom duplicate and no Explore Projects arrow.

## Project cards and case studies

Three cards per desktop row is the chosen layout. Four was too small; a single large project per row was tried and rejected in favour of scanning all three together. Existing breakpoints use two columns at 600px and one at 360px. Cards remain 4:3, within a maximum 1200px grid.

Keep the bold, simple, figurative black illustrations on solid project colours: Pecan blue `#264cba`, Ayuda red `#c44932`, Tributo yellow `#eed274`. They suggest each project’s purpose. Do not replace them with generic icons or the earlier rough doodles. The attractive phase spaces are retained as a separate study, not the chosen homepage thumbnails.

Hover/focus lifts the card once toward the top left with a small offset shadow. The panel must not jiggle. Artwork uses a visibly held-frame stop-motion loop, not smooth whole-image rotation, rubbery distortion or a replacement drawing that changes the character on hover. Pecan and Ayuda use four poses from 2×2 sprite sheets. Tributo uses original image pixels articulated at the elbows, with stable arm thickness and connected hands. Current frame holds are 240, 240, 300 and 240 milliseconds. Preserve the original resting illustration when motion begins. Respect reduced motion and stop animation on exit or when hidden.

Project interiors live in `projects.js` and retain their established editorial typography, imagery, banners and whitespace. Open each reader at the top; disclosures should start closed. Do not rewrite metrics or personal achievements without the owner’s instruction. Pecan’s blue banner is the approved 99% time-reduction banner. Ayuda’s video belongs before “Model the operation, including its decisions.”

## Throw-Away Thoughts

A TAT is a discarded thought represented by a realistic crumpled piece of paper, not a magazine. Currently use one white ball. CSS converts the original photographic asset to white while retaining its creases; there is no new raster edit. Hover/focus lifts it by 16px without spinning.

Click unfolds the same photographed paper into a full-screen readable sheet. Keep the material and colour continuous from ball through animation to the article surface. Avoid an initial colour flash, a switch to an unrelated cartoon object, or a wrinkled reading surface that harms legibility. Current unfolding lasts about 1.66 seconds, with held-frame rendering and late text reveal. Reduced-motion users skip the take.

The white/off-white sheet is `#faf9f5`; keep the canvas fill and reader background in agreement. Article styling retains the editorial spacing and large initial-letter reference. Article photographs were removed. Do not reintroduce a TAT number above the title. Use valid close and return symbols, never corrupted text encodings. Article content is temporary, not an authored final essay.

## Reading shelf and source reconciliation

Show Pantheon and Tier 2 together in one horizontally scrollable row. No visible tier headings. Exclude the prospective reading list and non-book resources. Retain differing heights, subtle natural leans, material texture and soft grounding shadows. Book captions stay horizontal even when a book is tilted. Clicking opens a review with the established book motion; preserve spine proportions during that motion. Reviews are placeholders until the owner supplies text.

`reading-data.js` stores book metadata; the rendered shelf in `index.html` must have exactly the same keys in exactly the same order because `app.js` currently binds by array position. The combined shelf now has 22 review entries: 10 Pantheon and 12 Tier 2. The three-volume Calvin and Hobbes set is one entry and one review. Existing book artwork is retained; new assets are edition-inspired recreations, not exact publisher scans or proof of the edition the owner possesses.

Source baseline: [Books collections](https://github.com/xabierfr/second-brain/blob/main/books/COLLECTIONS.md), inspected 8 December 2026, still dated 5 December. Later explicit decisions in Books chat `books 1` (https://chatgpt.com/c/6b073490-06d8-83ed-affc-bb57de298085) supersede it for this shelf: add Wherever You Go, There You Are and The Snowball to Tier 2; place The Complete Calvin and Hobbes fifth in the Pantheon; demote Be Useful to Tier 2; add Surely You’re Joking, Mr. Feynman! and Thinking in Bets to Tier 2. Do not mistake an assistant recommendation for an approved book addition. No background synchronization was installed.

New spine references:
- Calvin and Hobbes: the three-volume 2005 brown-cloth/gold-lettered hardcover set, [publisher](https://www.simonandschuster.com/books/The-Complete-Calvin-and-Hobbes/Bill-Watterson/Calvin-and-Hobbes/9780740748479), [spine reference](https://auctionet.com/en/4575674-watterson-bill-the-complete-calvin-and-hobbes-three-volume-set/images).
- Feynman: orange-red Norton original-jacket direction, [spine reference](https://www.abebooks.com/signed-first-edition/Surely-Joking-Feynman-signed-2nd-printing/32442752899/bd).
- Thinking in Bets: orange-red Portfolio Penguin hardcover direction, [publisher](https://www.penguinrandomhouse.com/books/552885/thinking-in-bets-by-annie-duke/9780735216358/), [visual reference](https://bookbot.com/g/3968805).

New PNGs retain transparent gutters. `reading.css` compensates for the side gutters on the Feynman and Thinking in Bets images using spine aspect ratios and image offsets; matching rules apply during review animation. Do not stretch the whole PNG into the visible spine width. All three new files must travel with the build.

## Phase-space study and its design criteria

Keep `phase-motion.html`, `phase-motion.js` and `phase-art-points.json` together. Preview: http://127.0.0.1:8767/phase-motion.html . This is a preserved separate exploration, not an active replacement for the homepage illustrations.

The owner liked the visual appeal of actual phase-space trajectories and wanted motion within the fixed shape. The requirements are:
- The attractor silhouette remains fixed within the image. A bright trail travels along its sampled trajectory; do not rotate or translate the entire thumbnail.
- Display order is Pecan / Tributo / Ayuda, mapping to Lorenz / Rössler / Thomas. Background colours match the projects; all three use white lines, including yellow Tributo. Earlier black-on-yellow comparison is superseded.
- Idle on load. Only the hovered image animates; keyboard focus provides equivalent access. It pauses on exit, retaining its current trail position. No autoplay or global Play button.
- Gentle pace; the Lorenz version was particularly too fast and is intentionally slower. Speeds are 200, 280, 280 sampled points per second respectively. These are rendering rates, not physical units.
- Respect reduced motion, pause when the document is hidden, redraw for resize and cap pixel ratio at 2. Touch does not start motion through pointer entry.
- They are mathematical visual studies, not product metrics or measured project data. Do not invent a data relationship or present the correspondence as scientific evidence.

The shared animation clock advances only interested scenes. A faint full trajectory provides structure, with a 950-point moving highlight drawn in 25 opacity bands and a small bright leading point. The JSON contains the retained sampled trajectories. Preserve their shape and source ordering `[0,2,1]`; regenerate only for an explicit design reason.

## File responsibilities and operation

This is a buildless static HTML/CSS/JavaScript site. No framework, package manager, backend or secret is required for the local preview.

- `index.html`: homepage markup, script/style order and both reader dialogs.
- `projects.js`: approved project narratives, images, metrics, video and disclosure content.
- `app.js`: project/review navigation, dialog scroll reset, video pause, book review opening/closing and focus return.
- `sketches.css`: current card grid and final homepage typography/spacing overrides.
- `divider.css`: shared heading typography plus historical unused divider rules.
- `reading-data.js`, `reading.css`, `assets/reading-*`: review metadata and shelf.
- `card-motion.js`, `tributo-rig.js`, `assets/project-art-*`, `assets/project-poses-*`: project thumbnails and motion.
- `magazines.js`: temporary TAT content and dialog control; its name is historical.
- `tat.css`, `paper-take.js`, `assets/tat-*`: paper ball, sheet and unfolding animation.
- `style.css`, `case-studies.css`, `magazines.css`, `front-spines.css`: base styling, project interior rules and retained legacy rules.

Styles load in this order: style, case-studies, magazines, front-spines, TAT, divider, reading, sketches. Later specificity can override earlier settings. Inspect the winning rule before changing type or spacing. Do not consolidate the layered styles during a small visual request. Keep cache-busting query strings current after edits; use UTF-8 and HTML entities or inline SVG for fragile navigation symbols.

Run `python -m http.server 8767 --bind 127.0.0.1` from this folder. Stop that process to stop the preview. Serve through HTTP rather than opening the HTML directly, because the phase study fetches JSON.

## Verification and next publication

8 December: new generated spine assets visually inspected; metadata/markup keys, collection totals, referenced assets, JavaScript syntax and local HTTP serving checked. A simulated phase-study interaction test previously checked idle load, hover start, leave stop, white strokes and reduced-motion handling. These checks do not substitute for browser rendering.

Interactive browser review in this pass was unavailable: the desktop browser helper failed to start with an invalid-directory error. Before publishing, inspect the actual viewport at the owner’s usual zoom, a short laptop screen and mobile; confirm the first-screen project glimpse, paragraph wrapping, new shelf spacing, all review openings, level hover captions, TAT continuity and phase hover behaviour. Also inspect the generated lettering at final display size. No production content, CI or deployment was verified in this pass.

When explicitly authorized to push: compare the current local candidate with the real website checkout, copy only the intended site files and assets, preserve deployment files such as CNAME, include this README/context guide, then commit/push the intended scope. Do not carry private chat exports, image-generation source directories or QA artefacts into the public site. For the separate private Builds index, reconcile the prepared `docs/second-brain/builds/personal-website.md` with the latest remote note rather than blindly replacing newer content. The local candidate and the live website must remain clearly distinguished until a deployment is checked.

## Project layout refinement on 9 December 2026

Ayuda’s opening text occupies the right desktop column, leaving the left for a future purposeful visual. A quiet generated concept map now occupies the left column. It illustrates response coordination around Valencia; its water patches and routes are schematic, not measured flood data. A visible caption makes that distinction. The later video shows the actual interface, giving the two visuals different roles. On mobile, text is a single column and the empty visual placeholder is hidden. Technical disclosures in Ayuda and Tributo now align their expanded bodies with the left edge of their summary. Do not restore the previous `margin-left:auto` right-column indentation. Paragraphs and definition lists retain a 75ch reading limit; the federated-learning figure uses the available width up to 1000px and scales down without overflow. These changes remain local pending publication.

Ayuda’s narrative was subsequently revised for a more conversational voice: foreground operational questions and design reasoning, keep implementation detail in the dropdowns, and close on the system’s capabilities and potential adaptation. Do not reintroduce the disclaimer-style closing the owner rejected. Preserve the distinction between a working demonstration and verified field deployment without turning the conclusion into a warning. The 75× banner was explicitly retained unchanged.

## Tributo introductory law video

The right-hand visual is now `assets/tributo-irpf-scroll.mp4`, a silent 10.5-second rapid vertical scroll made from an actual headless-browser capture of the official BOE consolidated IRPF law, starting at Article 7 (Rentas exentas) and continuing into subsequent provisions. Source: https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a7 , retrieved 9 December 2026. The clip is illustrative, not a representation of Tributo’s jurisdiction: the adjacent caption explicitly distinguishes Spanish tax law from the UK-focused prototype. It briefly holds the opening, scrolls, then holds the end. Native playback controls remain available; `law-video.js` starts only the visible clip in an open reader, respects reduced motion and pauses when hidden or closed. `app.js` pauses every reader video when navigating. The Ayuda concept illustration is retained in its existing opening section.

The law clip was narrowed to Article 7 alone (Rentas exentas, tax-exempt income), with its following articles excluded from the browser capture. Current assets: `tributo-irpf-article7.mp4` and `tributo-irpf-article7-poster.jpg`. It retains the original 900 source-pixel/second pace, with short opening/end holds and a shorter total duration of about 4.8 seconds, excluding the BOE amendment history and revision controls. The caption now reads “Article 7 of Spain’s IRPF law on tax-exempt income (yes, this is just one article).” The original broader clip is retained locally for rollback but is no longer referenced.

Approved map caption: “Illustrative response map with schematic flood areas.” This replaces the earlier “not measured flood data” caption while retaining the distinction between an illustrative map and a factual flood-data visualization.

Correction: the owner wants the Article 7 video to include its full amendment list/history as well as the article text. The active video is now `tributo-irpf-article7-history.mp4` (about 6.5 seconds), retaining the same scroll speed and pauses. Subsequent articles remain excluded from the capture. Do not trim it at the last legislative paragraph again. The earlier text-only clip is superseded.

## Reading-shelf sticky-note trial

Book clicks now open a small warm-yellow sticky-note popover beside the selected spine rather than the full review reader or book-opening animation. Only one note is open at a time. Outside click, Escape, close button and clicking the same book dismiss it; selecting another switches notes. Positioning stays within the viewport and follows shelf scrolling. The shelf remains scrollable and the note uses the existing system typeface, a subtle paper shadow and a brief lift/fade, with reduced-motion support. Short takeaways live in an optional `note` property in `reading-data.js`, resolved by book key. No personal takeaways have been invented: absent text shows “Your one- or two-line takeaway will go here.” with an explicit “Preview note” label. The full-review implementation is retained but disconnected from book-click handling, making this local design trial reversible. No changes to project-card navigation.

The initial large tooltip-like sticky-note trial was rejected. The current notes are about 144–156px wide, placed over the lower part of their book with a slight overhang. Fold corner size/side, subtle yellow paper tone and lean vary deterministically by book key. Avoid covering main titles and portraits where possible; lower-spine placement prioritizes these over publisher/author text. Hide the repeated visible title/author in the note while retaining the accessible label. Desktop and mobile opening, dismissal, focus return and viewport bounds were browser-tested. Current placeholder is explicitly marked “Preview note”; no owner opinions are invented.

The geometric folded-paper notes were rejected as artificial and too wide. The latest trial uses a generated photographic pale-yellow sticky-paper cutout with a gentle curved lift, no triangular CSS fold. Width follows the selected spine (clamped to 68–92px for legibility), centered over its lower edge. Curl side, subtle brightness and a very slight lean vary by book key. This prioritizes the appearance of attachment to one book; longer takeaways will wrap into more lines. Placeholder text is shortened and remains clearly labeled as a preview.

## Reading-shelf caption decision supersedes sticky-note trials

The owner rejected the sticky-note presentation. The active shelf now reveals title, author and a plain short takeaway beneath the spine on hover or keyboard focus. Touch users tap to toggle, tap elsewhere to dismiss; Escape also hides the caption. Only one caption is visible at a time. Captions counter-rotate to stay level, wrap to a maximum 260px, are kept within the viewport, and have reserved space below the shelf. `reading-takeaways.js` resolves optional `note` text by book key; absent notes show an explicit placeholder, never invented personal opinions. The old popover markup and active sticky-note CSS/script references were removed. There is no book-opening animation or modal on book clicks. Full-review code remains inactive for possible future use. No project-reader changes.

All 22 shelf entries now have owner-dictated takeaway text, recorded on 9 December 2026 in shelf order and lightly edited for grammar. Catherine’s author name was corrected from the dictated Kiyosaki to Robert K. Massie; the Feynman book’s stories were distinguished from a letters collection. Seven Habits uses only the owner’s general assessment because they had not settled on a more specific takeaway. Snowball’s wording was tightened from the owner’s description of intelligence/achievement coexisting with personal flaws. Preserve these as personal opinions, not independently assessed rankings.

## College book correction

The owner clarified that they read How to Win at College, not How to Become a Straight-A Student. Replace the old shelf entry in place, retaining Tier 2 membership, order and the owner's college takeaway. The current key is `college` and the new spine asset is `assets/reading-college.png`; title and author are How to Win at College / Cal Newport. The illustration follows the yellow/black/red Broadway Books edition direction: https://www.penguinrandomhouse.com/books/121348/how-to-win-at-college-by-cal-newport/9780767917872/ . It is an edition-inspired recreation rather than a publisher scan. Transparent gutters are compensated in CSS. Do not re-add the Straight-A Student title from the older GitHub Books collection; the owner's explicit correction supersedes that snapshot. No knowledge-base or website publication was performed in this pass.


## AI and Chaos essay (local draft, December 10, 2026)
- The white TAT ball now opens the submitted AI and Chaos essay, retaining the existing unfolding and reading styles.
- `essay-ai-chaos.js` contains the article; `docs/ai-and-chaos-original.txt` preserves the untouched submission. Do not rewrite the essay without instruction.
- Footnotes use * and ** with end-of-essay notes and return links; source references are inline hyperlinks.
- Graph 1 and Graph 2 remain explicitly pending original files from the ChatGPT “research” chat (6ae65564-0290-83ed-8f2d-0821ee5ae9b6): `economics_mathematics_minimal.svg` and `inflation_pyramid_dense_final.svg`. Approved captions are already in the article. Do not recreate or substitute earlier versions.
- The economics caption measures refereed AER pages containing mathematical expressions, not papers. Preserve that distinction.
- `assets/ai-chaos-systems.svg` renders the supplied Vensim AFTER sketch using the original 27 variable positions and 45 directed connections; the source is retained as `assets/ai-chaos-systems-source.2mdl`. SVG curves are reconstructed from stored handles, rather than a native Vensim export.
- The Heisenberg footnote retains the author's cautious attribution; the linked NERSC source identifies the anecdote as a legend with varying attributions.
- All essay work is local only; no publishing authorized.

- Essay typography refinement: title now uses a responsive 32–52px range, prose/endnote column is 740px (previously 660px). The large Georgia opening initial is inline on the text baseline; title and prose retain the site-wide sans-serif stack. Desktop/mobile preview checked with no horizontal overflow.

- December 10 follow-up: both approved graph PNGs supplied by the author are now embedded at GRAPH 1/GRAPH 2, copied unchanged to `assets/ai-chaos-economics.png` and `assets/ai-chaos-inflation-pyramid.png`, with full-size links. Earlier pending-asset note above is resolved.
- Approved editorial changes applied directly in `essay-ai-chaos.js`: “Throwaway Thought 1” label; indented A–C list; D–F merged into one ordinary paragraph; requested wording and emphasis revisions; shortened Oliveira hyperlink; Lex link moved to the cancer-cure sentence; final “More importantly…” sentence joined to the preceding paragraph. Original submission remains untouched in `docs/ai-and-chaos-original.txt`.
- Captions retain the research-chat wording except the author's subsequent requested pyramid-caption change: “This diagram does not even consider interdependencies between branches or every possible external shock.” All work remains local.

- Further author-approved essay edits: post-list paragraph starts “But” and its final sentence drops “So”; introductory sentence added to the hard-sciences paragraph without emphasis; supplied symbolic-regression/Deflex passage inserted between the AI computation and future-model sentences, retaining both supplied hyperlinks. Prose, list and endnotes widened from 740px to 960px; responsive mobile gutters unchanged. Local only.

- Unpublished local refinement: “hi there!” enlarged by about 20% with responsive sizes. The author’s disclaimer is appended after the essay’s closing paragraph, before endnotes so footnotes remain at the very end. Only typos were corrected; wording and informal tone retained.

- December 11, unpublished: Tributo’s illustrative Article 7 scroll has no native video controls and disables picture-in-picture/remote playback. Existing muted inline loop, visibility-based playback, and reduced-motion handling are preserved. Ayuda’s new narrative is being reviewed in chat; it has not replaced the published project copy.

- December 11, unpublished: author-requested essay tightening applied, including shortened opening, von Neumann wording, reduced repetition, joined understanding paragraph and italicized three understanding/application categories. Pecan adds the underserved-segment sentence, uses “I am pretty stubborn” and drops “commercial” from the product-development/traction heading. Ayuda review remains separate and unapplied.

- December 11, unpublished Pecan revision: introduction now defines the tool for sales teams before its origin story; conviction paragraph uses the team’s past perspective and “had turned”; narrowing-focus introduction uses the author’s inline 1–3 framing, followed by the existing three reasons labeled A–C in bold.

- December 11, unpublished Tributo review: local layout places the presentation photo last, after the three dropdowns; the existing results section is moved before the dropdowns pending approval of the new narrative, which folds results into the contribution paragraph. No new draft wording is applied yet. The author reports FLock inference, federated training and blockchain validation implemented, plus officials reviewing conversations/sources, handling escalations and monitoring requests. Any new narrative must retain prototype scope and avoid claiming that blockchain guarantees tax-answer correctness.

- December 11, unpublished: ten author-requested reading takeaways updated. Tributo local draft reflects the author-edited review 91643, with a small additional tracked-review pass and a proposed closing sentence. The deduction graphic follows AEAT’s official example: €6,900 eligible annual rent, €22,100 taxable income, €2,835.17 capped base, €284.93 deduction; qualifying pre-2015 tenancy. The graphic is immediately after the deduction paragraph and is native HTML/CSS, not an edited screenshot. Preserve the income-dependent cap. The separate blockchain paragraph removed by the author stays removed. Interfaces, banner, dropdowns and final photo are retained; no publication authorized.


### Local review: December 11, 2026
Applied the owner-edited Tributo draft: removed the deduction graphic, moved the tax-guidance motivation paragraph to the beginning of Tackling a big problem, and placed the existing dropdowns before A unique perspective. The presentation photo remains the final element. Ayuda’s How it works now places its heading above full-width prose, matching Pecan’s full-width section. These changes remain local pending review.


### December 11, 2026: publication of final copy review
The owner authorized publication of the current local portfolio after reviewing the pending edits. This supersedes the unpublished status of the earlier December 11 notes above. The deduction graphic was rejected and removed. Tributo retains its attribution in the yellow banner, links the wait-time evidence directly, places motivation under Tackling a big problem, and places the unchanged technical dropdowns before A unique perspective, with the presentation photo last. Pecan uses the owner’s latest personalization/market copy and moves its interface image immediately after Taking charge of product development and traction. Ayuda uses the owner’s revised prototype narrative, merged Foundry introduction, tabular-data explanation and screen-position descriptions; How it works remains full width. Pending essay wording and book takeaways are included. No preview/check images are published.


### December 11, 2026: conservative cleanup (local only)
Removed the unloaded sticky-note controller and wrapped-shelf trial stylesheet; superseded law-scroll videos/poster; the unused Tributo pose sheet, Straight-A Student spine and sticky-note texture; the unused yellow-paper SVG filter; the inactive card-jiggle keyframes; and CSS exclusively for the removed decorative divider. All three phase-space study files are unchanged. The future long-review opening code remains intentionally retained, as documented above. Historical layout styles that still contribute shared properties were not rewritten. Removed source files have a local recovery backup outside the site. No visible content, active animation code, artwork, playback timing or interaction is intentionally changed. Cleanup is not published.

Cleanup verification: 18 before/after screenshots at 1440px and 390px matched byte-for-byte. Across 34 captured states/frames, computed styles and geometry matched after normalizing CSS property enumeration order; all six paper poses and four Tributo articulated poses matched. Phase-space file hashes and all active interaction/animation JavaScript are unchanged. Eight unused files removed (15,092,806 bytes); recovery backup lives outside the website. Public repository and live website remain unchanged.


### December 11, 2026: cleanup publication authorized
The owner approved pushing the verified local cleanup to the public website repository. This supersedes the local-only cleanup status above. The cleanup removes eight unused files and isolated inactive CSS/SVG definitions; the phase-space study and active animation JavaScript remain unchanged. The recorded desktop/mobile and animation comparisons passed before publication.


### December 11, 2026: prioritize project and TAT loading
Book spines now use dimension-matched transparent inline SVG placeholders and retain their original PNG/SVG artwork in data-book-src. The new book-images.js requests all shelf artwork when the reading section enters a 500px viewport margin, or when a book receives focus; browsers without IntersectionObserver load immediately. Explicit image dimensions reserve the original spine proportions, including the three specially cropped spines. Spine fetchpriority is low. This avoids about 26.5 MB of book-image requests on the opening screen, leaving all project/TAT asset requests and animation code untouched. Desktop (1440px) and mobile (390px) checks confirmed zero initial book-image requests, loading before the shelf entered view, unchanged geometry within browser floating-point rounding, and byte-identical homepage and shelf screenshots. All three project loops and the actual six-pose TAT opening/closing were exercised successfully. No artwork was recompressed and phase-space files are unchanged.


### Current local direction: original art restored, pixel study discarded
The owner rejected the pixel/digital visual identity. The canonical local preview is index.html at http://127.0.0.1:8767/ . Original figurative project illustrations, original held-pose hover controller and white photographic TAT ball are restored. The entire 22-book shelf remains on the homepage. The essay title is permanently visible beneath the ball in two regular-weight 14px lines. Its six photographed opening poses are unchanged; total opening duration is shortened from 1320ms to 1050ms (about 20%). Reduced motion still opens immediately.

Preserve accepted local copy: intro reads “My name is Xabi. This is the space I use to post the stuff I'm working on and whatever I find interesting. Feel free to reach out!”; essay is “Doomed to be more science but less social.”; disclaimer uses “because that's exactly what the posts are” and “I use them to explain my thought process to myself as much as to the reader.” These now live in canonical source rather than experiment-time substitutions.

Removed the digital prototype pages, pixel renderers, icon overrides, experimental document SVG, separate-reading-page trial stylesheet and superseded trial documentation from the active local site. A recovery backup is stored outside the website folder. The phase-space study, original project illustration/pose assets, book artwork and photographic paper sprites are preserved. Nothing from this local revision is published or copied into the live GitHub checkout.


### Publication approved: cleaned original visual direction
The owner confirmed publishing the cleaned canonical local site. This supersedes the local-only status for the immediately preceding revision. Included: restored original project art and photographic paper ball, permanent regular-weight two-line essay title, 1050ms six-pose opening, latest intro/title/disclaimer wording, and all 22 books on the homepage. The discarded digital/pixel experiment is absent from the publication; original project animation sources and the phase-space study remain unchanged. Desktop/mobile checks passed for the project loops/readers, all six opening poses, reduced-motion behavior, full shelf/notes and horizontal overflow.
