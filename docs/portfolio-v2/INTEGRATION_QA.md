# Portfolio V2 integration and QA checkpoint

## Verified against source (2026-12-06)
- Approved four HTML file hashes match the baseline (local SHA-256 verification).
- All 21 project IDs and Work links match the original project dataset.
- All 31 new cover/tool/certificate imports exist in the repository tree.
- All 21 project folders contain original artwork. Existing data remains unchanged.
- JavaScript syntax checked for silkMotion.js and pageMotion.js.
- Local Chromium baseline checks of the three standalone Home/Work/About HTML references at 1440×900 and 390×844: no horizontal overflow, no uncaught page errors, Work UX/UI filter shows seven items, List mode switches, mobile menu opens and closes with Escape. Network was blocked, so remote image and font loading were not validated; these were reference HTML tests, not React deployment tests.

## Integration repairs
- Back to top now scrolls to the root instead of replacing the HashRouter route with #top.
- Central route table and document titles, instant route scroll reset.
- Unknown paths/IDs use the same V2 header/footer and an accessible return action.
- Added browser QA for the Vite production build: all 21 detail routes at desktop/mobile plus main routes at desktop/tablet/mobile, images, overflow, navigation, filters, certificate dialog, keyboard image zoom and Silk motion.
- QA workflow runs the actual build and captures screenshots and a JSON report. It does not publish production.

## Remaining release gates
No live React browser result has been obtained in this environment (GitHub and Vercel DNS/access blocked). A successful Vercel status is not a visual or usability test. Workflow results, image/interaction failures, reference comparison, font delivery, performance and explicit release approval remain pending. Do not merge main or claim 100%.

## QA Run #1 — infrastructure correction
Run 47633491215: npm ci and npm run build passed; Playwright package installed; browser install failed because ubuntu-latest resolved to unsupported Ubuntu 26.04 (Playwright 1.55.0). No browser test ran. Pin runner to Ubuntu 24.04. The next run must execute the unchanged 68-case suite; a new run is not a pass. Main remains unchanged.
