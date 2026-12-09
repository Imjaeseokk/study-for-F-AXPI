# Roadmap

## Current

- Static curriculum browsing, completion, Chapter and Topic study sessions, learning levels, History, search, theme, and JSON backup.
- V2 storage with first migration from V1. Existing completed Topics restart incomplete; historical logs and notes remain.
- Automated curriculum integrity and storage migration checks.

## Next, in priority order

1. Browser smoke test on desktop and narrow mobile widths, including backup round trip and keyboard navigation.
2. Improve search so matching Topics are visible without scanning an entire Chapter.
3. Add target learning level and an optional lightweight Context–Verification tag to Topic sessions.
4. Add review date and a simple review queue after real usage shows the needed cadence.
5. Add Part and Chapter statistics derived from sessions; do not duplicate calculated totals in storage.
6. Add stable Part IDs and curriculum IDs before adding a second curriculum.
7. Consider sync or a backend only when multiple devices and backup friction justify its cost.

Keep work on `main` in small commits. Use a temporary branch only for a risky structural change. Discuss schema or stack changes with the owner before implementation.
