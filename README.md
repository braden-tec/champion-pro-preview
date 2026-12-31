# Champion Pro Decks | Local design previews

Open index.html in a browser with the assets folder, style.css and survey.js alongside the HTML files. No build, server, account or remote dependencies are needed. These are review pages, not live estimate forms.

- winter-deck.html: 10% off new and replacement decks this winter, free deck estimate. The three photographs and white logo come from Champion’s published deck page. No invented reviews, completion claims or extra promotions. Confirm final scope, eligibility and offer language before production.
- dock-renovation.html: East Tennessee dock resurfacing and renovation, subject to assessment. The lake scene and two aligned surface views are original illustrations, not project photos. Use the slider or arrow keys to compare the same detail. No verified dock portfolio is available. No discount or guaranteed completion date.

## Preview boundaries

Use sample details only. Each six-step demonstration ends with a local confirmation, not a lead. Answers stay in page memory while navigating between steps and clear on completion. Reloading or leaving the page can discard progress. The planning-state question is a placeholder, not a budget or qualification rule. Future qualified and nurture thank-you paths require confirmed investment criteria and separate implementation. The existing GHL pipeline, automations and Control Room are untouched.

All paths are relative. The pages specify noindex/nofollow, restrict scripts, styles and images to local files, and block connections and form actions through CSP. No trackers, storage writes, API calls, CRM, credentials or real submissions. Noindex is not access control. JavaScript is required for the surveys and moving divider; page links and FAQ disclosures are native HTML.

## Local verification

- Parsed all HTML with lxml, checked duplicate IDs, asset and anchor targets, CSP and copy boundaries. Ran node --check survey.js and git diff --check.
- Rendered local files in headless Chromium. Also exercised a nested project path with Playwright fulfilling every allowed request from disk, not a public host. Checked index and both pages at 320, 356, 375, 390, 430, 540, 640, 768, 849, 850, 1024, 1280, 1440, 1600 and 1920 CSS pixels for overflow, image loading and control geometry. Reviewed mobile and desktop screenshots, including survey states.
- At 320, 390 and 1440: exercised both estimate links, cross-links, FAQs, comparison input, required fields, invalid email and phone, optional lake field, retained choices and text through Back and Continue, literal markup in a text answer, contact last, demo completion and restart. Verified no requests during survey interaction, no cookies or web storage entries and no browser errors in the test run.
- Chromium emulation only. No physical-device, Safari, Firefox, public-host or live integration testing. No production changes or publication.
