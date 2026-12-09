# Changelog

## Unreleased

- Fixed Topic study form clearing the note and minutes immediately after submission. Submitted values now remain visible; saved sessions remain in History.
- Refined system typography, controls, track selection, and monochrome icon navigation for light and dark themes.

## 2026-12-09

- Added Topic learning levels L0–L4 and Topic study sessions while retaining Chapter study sessions.
- Added V2 storage validation and migration, visible focus navigation, mobile statistics layout, and automated integrity checks.
- Data compatibility: V1 completed Topic flags reset on first migration or V1 backup import by owner request. Historical logs, drafts, and theme remain; the original V1 LocalStorage key remains available for recovery. V2 backups preserve current completion flags.
