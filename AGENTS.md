# Agent guidelines

- This is a personal learning tool. Prefer small changes on `main` and concise Conventional Commits.
- Do not change or remove existing curriculum content, IDs, questions, keywords, resources, or practice tasks without an explicit request.
- Treat Chapter and Topic IDs as permanent references. Compare counts and reference integrity before and after content edits.
- Preserve user data and old storage keys through schema migrations. Test old and new backups before changing persistence.
- Keep the Vanilla HTML, CSS, and JavaScript stack unless a concrete need and migration cost have been discussed.
- Run `node --test` and `node --check app.js` after relevant changes. Verify GitHub Pages relative paths for asset edits.
- Never commit personal notes, exported JSON, credentials, or internal company data.
- Update the small set of project docs when behavior or compatibility changes. Do not add process documents without a need.
- Push or deploy only when the user requests it.
