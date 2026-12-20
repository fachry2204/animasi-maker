# Project instructions

Authorized addition: character sheets and generated video clips in the existing editor.
Reuse Tuyul components and file storage; preserve existing pages and credentials privacy.
Authorized: automate single-narrator selected-voice generation on the Google AI Studio website
through the managed Playwright Chrome profiles. Never auto-repeat a generation after failure.

Preserve the user-approved Tukang Ngonten display branding, existing logic, and user work.
Current authorized scope: conversion to a browser application, local file storage,
and removal of account/license requirements. Do not redesign pages without approval.
Also authorized: Gemini API integration for script writing and audio transcription,
including a settings form. Preserve the current brand and editor layout.
Keep API credentials in `data/private/gemini.json`, never in client code, logs or QA evidence.

For future authorized UI/UX, screenshot-to-UI, dashboard, chart, or designed PDF work:
use the existing `ui-ux-pro-max` skill for design guidance.
Keep explicit project branding. Notaris Digital uses Ivory and Gold.

Use `C:/Users/Administrator/.codex/skills/playwright-interactive/SKILL.md` for browser QA
through persistent `mcp__node_repl.js`. Shared runtime:
`C:/Users/Administrator/.codex/tools/notaris-design/node_modules`.
For reference-based design, inspect the image, implement in the existing stack,
run the app, capture and inspect screenshots, compare and iterate. A passing build
does not establish visual completion. Report missing visual QA dependencies.

Keep project/media data on disk through `api/storage.php`; do not fall back silently
to browser-only storage. The server is loopback-only and has no login. Never restore
calls to the original licensed backend as a substitute for configuring a new AI integration.

User-approved display brand: Tukang Ngonten. Keep existing green theme and editor layout.
The displayed application version is 1.0.0. Do not increase it unless the user explicitly requests it.
Voice website automation supports the voices listed in the app. Voice preview uses a single play/pause button without a visible audio player, as requested by the user.
Authorized: generate scene images using the user's selected Gemini Canvas through managed Playwright Chrome profiles. Open its automation tab in the background when absent and reuse it when available. Stop on Google access denial; never bypass permission restrictions.

Keep separate authenticated Chrome profiles beneath data/private/browser-profiles; never expose their session data. The user selects the profile for images and voice.

The Chrome aktif option uses Chrome’s user-authorized built-in remote debugging via Playwright. Open only new tabs from the exact Tukang Ngonten tab that requested connection. Never auto-approve Chrome permissions or close the user’s regular browser.
