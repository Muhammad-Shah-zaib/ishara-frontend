# Changelog

The frontend and the server each have their own version, so one can change without the other. This file tracks the frontend: when it changes for a release, bump `version` in `package.json` and add an entry here. The whole app also has one version of its own; the release notes list it with the frontend and server versions it contains. Versions are for our records only and are not shown in the app.

## 0.2.0 (2026-12-09)

- Repo renamed to `raabta-ai-frontend`; the site now deploys to `/var/www/raabta-ai-frontend` and is built against `raabta-ai-app.duckdns.org`.
- Every remaining Ishara name in code comments, docs, tests and templates is now Raabta AI.

## 0.1.0 (2026-12-09)

- Renamed the app to Raabta AI (logo, tab title, page copy, transcript file name).
- Home: removed the FAQ section and its footer link.
- Home: "How it works" now has three steps (Camera, Model, Subtitles).
- Home: the dataset note now only says it is verified by professional signers; removed the signer count, clip numbers and scope note.
- Home: the "About the project" button is now "About us".
- About: acknowledgements no longer name the interpreters' company or the number of signers.
- The app name now comes from one constant, `APP_NAME` in `src/core/constants/app.ts` (also fills the tab title through `vite.config.ts`). Never hardcode the name.
