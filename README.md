# Ultimate Audiology Resource

Independent local educational preview, 17 December 2026. UK professional context with England service examples. No patient records, diagnostic decisions or simulators. Clinical sign-off is pending.

Open index.html directly or use Node 22+ and Python 3. Run npm test to validate content and build the static site, then npm run preview to serve dist on localhost port 8774. Only dist is intended for preview distribution. The app has no runtime package dependencies. Local storage belongs to the browser origin. Use a dedicated origin and export reflections before moving the app.

## Fourth preview

The 20 modules now have 25 terms and 25 cards each. There are 75 fictional cases, five diagrams and 25 OSCE stations. The separate BSA Practice Guidance library links 21 entries to reading tasks and modules. Eleven guides cover clinical and professional pathways. The 200 revision questions share explanations with the glossary. Quiz answers last until a reload or reset. No patient information is needed.

The 17 December follow-up for 0.4.1 reached 86 URLs. The Source Library records targeted checks for the original 21 flags and three further pages. The current cochlear chapter replaces archived NBK531483. See REVIEW.md for scope. Independent clinical review is pending.

## Third preview

All 20 modules now include a clinical reasoning exercise. The learning workspace includes three original SVG teaching diagrams with text alternatives, 12 OSCE stations with local self-assessment, seven legal topics and 16 professional topics. Run node tools/anatomy.mjs from the project root to regenerate the diagrams, then npm test. Clinical examples are independent study prompts, not clinical instructions or formal examination criteria.

The 16 December 2026 follow-up reached 61 links. See docs/source-review.md for the 16 targeted checks and their limits. The in-app review is a dated editorial record, separate from HTTP monitoring.

## Second preview

The 20 modules now include applied explanations, recording exercises, 15 terms each and related guidance. The 18 BSA reading companions include document review tasks and practice examples. There are nine professional guidance topics, 300 definitions, 325 flashcards and 50 fictional cases. See content/depth.js and content/terms.js for the new material. content/catalogue.js connects these entries to the original module order.

The 16 December check reached all 49 URLs. Eleven page fingerprints changed and are identified in the Source Library. The third preview records targeted checks of these pages. The figures shown in the app are a dated editorial snapshot. Check the new report and update the snapshot when repeating the review.

## Editorial workflow

- Edit content/modules.js for the 20 short lessons. Each row links the term, study question, discussion and source identifiers. The flashcards, glossary and cases share these rows.
- content/bsa.js holds title, index year and publisher URL from the BSA current procedures index. content/sources.js holds the reference directory and companion prompts. Preserve the mapping between procedure rows and reading prompts. Check all links, age groups and amendments manually before clinical sign-off.
- Run npm run monitor manually to check all registered sources. reports/latest.json records HTTP results and fingerprints. reports/baseline.json preserves first observations until reviewed. A changed hash can reflect navigation or page metadata. After reviewing a changed document, update its baseline hash to the accepted hash from latest.json and log the decision. Never publish changes automatically. The script does not extract recommendations.
- Recheck permissions before reproducing or transforming publisher material. NICE entries are external links. Keep identifiable information out of search, examples, CPD and exported files.
- tools/browser-check.js runs with Playwright CLI run-code against a disposable, empty browser profile on localhost port 8774. It exercises local data deletion and reset. Never run against a profile containing personal data.

## Next release

Continue reviewing the expanded lessons and worked cases. Review specialist content with appropriately qualified audiologists and document their review scope. Add an editorial dashboard, permission records and a scheduled monitoring job after deciding on hosting. Community and wellbeing sections are outside this first build. No remote repository or hosting account is linked.
