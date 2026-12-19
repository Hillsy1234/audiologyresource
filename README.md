# Ultimate Audiology Resource

[Live site](https://ultimate-audiology-resource.netlify.app/) · [Learning index](https://ultimate-audiology-resource.netlify.app/learning/)

## Educational use only · 0.12.2

This resource supports audiology learning, revision and continuing professional development. Always refer to current professional guidance, manufacturer instructions, local procedures and your individual scope of practice. This resource does not replace clinical judgement or professional supervision.

## Phase 12 · 19 December 2026

[Professional portfolio](https://ultimate-audiology-resource.netlify.app/#portfolio) uses dated CPD log entries, evidence references and a locally saved draft. [Supervision and goals](https://ultimate-audiology-resource.netlify.app/#supervision) includes eight discussion prompts and an action tracker. Save edits before navigating. Version 12 backups include these records and accept versions 5, 7 and 11. Use anonymous learning notes only. The profile export is a working draft with no automatic submission or attachment storage.

Run tools/portfolio-check.js via Playwright run-code in a clean disposable browser profile alongside the existing suites.

## Phase 11 · 19 December 2026

[Student and exam hub](https://ultimate-audiology-resource.netlify.app/#hub) includes 500 single-best-answer questions, 150 fictional cases, 50 OSCE stations in ten circuits, 45 written exercises and 12 calculations. Both 40-question mocks sample the same bank with no overlap between A and B. Each includes two questions per core module. No external exam board or pass standard is implied.

The seven- and thirty-day plans, latest result per question and spaced card schedule stay in this browser. Version 11 backups accept versions 5 and 7. Preserve question IDs and deck order across future releases or migrate progress. Run tools/hub-check.js via Playwright run-code in a clean browser alongside the regression suite.

## Phase 10 · 19 December 2026

[Advanced specialist modules](https://ultimate-audiology-resource.netlify.app/#advanced) add 20 worked cases, theory discussions, supervision questions and knowledge checks. The 60 public lessons comprise 20 core, 20 specialist and 20 advanced modules. IDs 21–40 in the specialist and theory routes correspond to advanced lessons 1–20. The original IDs remain stable. The specialist and advanced sets share the revision plan and store separate reading records. Use content/advanced.js for both public and interactive versions.

## Phase 9 · 19 December 2026

[Clinical interpretation](https://ultimate-audiology-resource.netlify.app/#visual) contains 14 fictional worked examples. The values in content/visual.js generate both the graphs and the tables. The simplified illustrations do not represent individual patients. Changes to the source records require clinical review. The current release remains independent learning material awaiting sign-off.

[Reading settings](https://ultimate-audiology-resource.netlify.app/#access) use separate browser storage shared by the app and the learning index. The mobile menu opens at the first group and Escape returns to the menu button. Run tools/reading-check.js through Playwright CLI in a disposable profile. Review Easy Read drafts with readers before claiming suitability.

## Phase 8 · 19 December 2026

Open [the evidence register](https://ultimate-audiology-resource.netlify.app/#watch) or [the open checks](https://ultimate-audiology-resource.netlify.app/#watch-open). Search by source, document or related lesson. CSV downloads contain the current selection and public evidence only. The register uses a generated catalogue from tools/evidence.mjs and overlays scheduled results. It remains searchable if the scheduled service fails. tools/register-check.js exercises simulated outages and recovery in an isolated Playwright session.

The release check time in tools/registry.json records the last verified manual scan for each URL. Never advance it on a failed request. Do not change the baseline to clear a scheduled difference without reviewing the source. The linked PDFs for disputed dates point back to the editorial issues on their publication pages.

## Phase 7 · 19 December 2026

Specialist reading, revision flags, answers, placement tasks and OSCE observations are stored on this browser. The revision plan uses the latest attempt. The five placement circuits cover the 25 existing stations. Older audiology-5 backups restore with empty new fields. New backups use audiology-7. Use tools/legacy-check.js in a separate disposable profile to test migration.

Install with Node 24 and npm ci. Run npm test to generate dist, then npm run preview on localhost port 8774. Production deploys from main on Netlify. The live source monitor needs Netlify Functions and Blobs. No patient records, diagnostic decisions or simulators.

The site generates 40 static lessons (20 core and 20 specialist) from the same content as the interactive app. Use a separate disposable browser for tools/browser-check.js, tools/accessibility.js and tools/index-check.js through Playwright CLI run-code. The tests clear learning data on the test origin. Never use a personal profile.

## Source monitoring

The scheduled function checks one of 24 batches at minute 05 of each UTC hour. Each link is checked daily. The UTC schedule does not shift for British Summer Time. The public source-status function returns only publisher checks. Scheduled snapshots and dated history are stored in the site-wide source-watch store. Netlify static headers apply to CDN files only. The function sets its own response headers.

Review /#watch for changes, failed requests and overdue checks. No teaching content is changed automatically. For a manual check, run npm run monitor and inspect reports/scan.json. The registry holds the initial 19 December text or PDF hashes. The review flag preserves editorial concerns separately from automated differences. See /#checks for the 47 decisions, seven additional procedures and three unresolved checks. The 122 monitored URLs include 18 linked BSA PDFs. Compare the publisher text with the relevant teaching points before changing a baseline or clearing a review flag. Update the dated editorial record and registry together. Add new source URLs to the registry before building. Test all changes before publishing.

## Fourth preview

The 20 modules now have 25 terms and 25 cards each. There are 75 fictional cases, five diagrams and 25 OSCE stations. The separate BSA Practice Guidance library links 21 entries to reading tasks and modules. Eleven guides cover clinical and professional pathways. The 200 revision questions share explanations with the glossary. Quiz answers last until a reload or reset. No patient information is needed.

The 17 December follow-up for 0.4.1 reached 86 URLs. The Source Library records targeted checks for the original 21 flags and three further pages. The current cochlear chapter replaces archived NBK531483. See REVIEW.md for scope.

## Third preview

All 20 modules now include a clinical reasoning exercise. The learning workspace includes three original SVG teaching diagrams with text alternatives, 12 OSCE stations with local self-assessment, seven legal topics and 16 professional topics. Run node tools/anatomy.mjs from the project root to regenerate the diagrams, then npm test. Clinical examples are independent study prompts, not clinical instructions or formal examination criteria.

The 16 December 2026 follow-up reached 61 links. See docs/source-review.md for the 16 targeted checks and their limits. The in-app review is a dated editorial record, separate from HTTP monitoring.

## Second preview

The 20 modules now include applied explanations, recording exercises, 15 terms each and related guidance. The 18 BSA reading companions include document review tasks and practice examples. There are nine professional guidance topics, 300 definitions, 325 flashcards and 50 fictional cases. See content/depth.js and content/terms.js for the new material. content/catalogue.js connects these entries to the original module order.

The 16 December check reached all 49 URLs. Eleven page fingerprints changed and are identified in the Source Library. The third preview records targeted checks of these pages. The figures shown in the app are a dated editorial snapshot. Check the new report and update the snapshot when repeating the review.

## Editorial workflow

- Edit content/modules.js for the 20 short lessons. Each row links the term, study question, discussion and source identifiers. The flashcards, glossary and cases share these rows.
- content/bsa.js holds title, index year and publisher URL from the BSA current procedures index. content/sources.js holds the reference directory and companion prompts. Preserve the mapping between procedure rows and reading prompts. Check all links, age groups and amendments manually before clinical sign-off.
- Recheck permissions before reproducing or transforming publisher material. NICE entries are external links. Keep identifiable information out of search, examples, CPD and exported files.
- tools/browser-check.js runs with Playwright CLI run-code against a disposable, empty browser profile on localhost port 8774. It exercises local data deletion and reset. Never run against a profile containing personal data.

## Next release

Review specialist teaching with qualified audiologists and document the scope of their review.
