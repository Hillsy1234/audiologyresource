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

## References

[Find a reference](https://ultimate-audiology-resource.netlify.app/#watch) searches the bibliography and related lessons. The public sources.json contains citations and lesson links only. Keep operational records outside public builds and version control.

## Phase 7 · 19 December 2026

Specialist reading, revision flags, answers, placement tasks and OSCE observations are stored on this browser. The revision plan uses the latest attempt. The five placement circuits cover the 25 existing stations. Older audiology-5 backups restore with empty new fields. New backups use audiology-7. Use tools/legacy-check.js in a separate disposable profile to test migration.

Install with Node 24 and npm ci. Run npm test to generate dist, then npm run preview on localhost port 8774. Production deploys from main on Netlify. The live source monitor needs Netlify Functions and Blobs. No patient records, diagnostic decisions or simulators.

The site generates 60 static lessons (20 core, 20 specialist and 20 advanced) from the same content as the interactive app. Use a separate disposable browser for tools/browser-check.js, tools/accessibility.js and tools/index-check.js through Playwright CLI run-code. The tests clear learning data on the test origin. Never use a personal profile.

## Source monitoring

The scheduled function checks one of 24 batches at minute 05 of each UTC hour. Each link is checked daily. The UTC schedule does not shift for British Summer Time. Scheduled snapshots and dated history are kept in Netlify Blobs.

Use npm run monitor for a manual check. Keep reports in the ignored reports directory. The scheduled checker writes directly to private Netlify storage. No public status API is required.

## Editorial workflow

- Edit content/modules.js for the 20 short lessons. Each row links the term, study question, discussion and source identifiers. The flashcards, glossary and cases share these rows.
- content/bsa.js holds title, index year and publisher URL from the BSA current procedures index. content/sources.js holds the reference directory and companion prompts. Preserve the mapping between procedure rows and reading prompts. Check all links, age groups and amendments manually before clinical sign-off.
- Recheck permissions before reproducing or transforming publisher material. NICE entries are external links. Keep identifiable information out of search, examples, CPD and exported files.
- tools/browser-check.js runs with Playwright CLI run-code against a disposable, empty browser profile on localhost port 8774. It exercises local data deletion and reset. Never run against a profile containing personal data.

## Next release

Review specialist teaching with qualified audiologists and document the scope of their review.
