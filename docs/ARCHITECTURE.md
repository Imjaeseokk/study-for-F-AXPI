# Architecture

This is a static Vanilla JavaScript application. `index.html` loads `curriculum.js`, `storage.js`, and `app.js` in that order; `style.css` owns the visual tokens and responsive rules. All paths are relative so the site can run under a GitHub Pages repository path.

`curriculum.js` exposes six Parts with 32 Chapters, 64 Topics, and 46 Resources. Chapters reference Resources by numeric ID. Topic and Chapter string IDs are permanent user data references, even if titles change. Part navigation currently uses array position, so moving Parts needs a separate migration design.

`storage.js` owns schema validation, V1 migration, JSON import, and LocalStorage access. Current key: `ai-engineering-study-v2`; legacy key: `ai-engineering-study-v1`. The V1 key is retained after migration. V2 state has `schemaVersion`, `done` (Topic ID to completion timestamp), `levels` (Topic ID to L0–L4), `logs` (check, uncheck, study, or level events), `drafts` (Chapter ID to text), and `theme`. Study logs can reference a Topic or Chapter. Unknown but well formed IDs remain in data and are shown as removed curriculum items in History.

On the first V1 migration, completed Topics are intentionally reset to incomplete and L0 per the owner's decision. Historical check/uncheck logs, Chapter study logs, drafts, and theme remain. Importing a V1 backup uses the same rule. V2 backups retain completion and levels. A failed load does not overwrite the stored record; importing a valid backup can recover it.

`app.js` handles hash navigation, rendering, and UI events. Search filters Chapters; it does not yet narrow individual Topics. The theme and user state are local to the browser origin, with no sync. JSON backups contain plaintext notes; keep them private.

Design uses a warm document background, thin rules, high contrast text, light/dark tokens, a desktop sidebar, mobile stacked navigation, visible focus, and a skip link. The personal blog was not independently verified as an exact visual reference.
