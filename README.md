# Ultimate Audiology Resource

Independent local educational preview, 16 December 2026. UK professional context with England service examples. No patient records, diagnostic decisions or simulators. Clinical sign-off is pending.

Open index.html directly or use Node 22+ and Python 3. Run npm test to validate content and build the static site, then npm run preview to serve dist on localhost port 8774. Only dist is intended for preview distribution. The app has no runtime package dependencies. Local storage belongs to the browser origin. Use a dedicated origin and export reflections before moving the app.

## Editorial workflow

- Edit content/modules.js for the 20 short lessons. Each row links the term, study question, discussion and source identifiers. The flashcards, glossary and cases share these rows.
- content/bsa.js holds title, index year and publisher URL from the BSA current procedures index. content/sources.js holds the reference directory and companion prompts. Preserve the mapping between procedure rows and reading prompts. Check all links, age groups and amendments manually before clinical sign-off.
- Run npm run monitor manually to check all 39 sources. reports/latest.json records HTTP results and fingerprints. reports/baseline.json preserves first observations until reviewed. A changed hash can reflect navigation or page metadata. After reviewing a changed document, update its baseline hash to the accepted hash from latest.json and log the decision. Never publish changes automatically. The script does not extract recommendations.
- Recheck permissions before reproducing or transforming publisher material. NICE entries are external links. Keep identifiable information out of search, examples, CPD and exported files.
- tools/browser-check.js runs with Playwright CLI run-code against a disposable, empty browser profile on localhost port 8774. It exercises local data deletion and reset. Never run against a profile containing personal data.

## Next release

Expand the introductory lessons, glossary, flashcards and cases. Review specialist content with appropriately qualified audiologists and document their review scope. Add an editorial dashboard, permission records and a scheduled monitoring job after deciding on hosting. Community and wellbeing sections are outside this first build. No remote repository or hosting account is linked.
