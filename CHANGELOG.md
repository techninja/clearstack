# Changelog

All notable changes to this project will be documented in this file.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.4.43] - 2026-12-04

- chore: update deps for CVEs
- chore: random linting


- chore: bump all deps to latest including majors (markdownlint-cli2, eslint-plugin-jsdoc, stylelint 18, typescript 7, @web/test-runner-playwright 1.x, @open-wc/testing 5)
- docs: rename EM_CLEARSTACK_BUILDOUT_FEEDBACK.md → TECH_DEBT.md, broaden scope, add stack recipes and .component auto-import candidates

## [0.4.42] - 2026-10-25

- feat: add extensible docs browser CLI

## [0.4.41] - 2026-10-18

- bonk: what a dummy!

## [0.4.40] - 2026-10-18

- bugfix: tsc line issues for typing

## [0.4.39] - 2026-10-16

- chore: fix full env merge list

## [0.4.38] - 2026-10-16

- feat: env injection (as it should have been!)

## [0.4.36] - 2026-10-12

- chore: tighten api for more complete spec results

## [0.4.35] - 2026-09-16

- Update deps for security

## [0.4.34] - 2026-09-16

- Even better watch UI formatting for long log lines

## [0.4.33] - 2026-09-16

- Improve watch check list length

## [0.4.32] - 2026-09-15

- Beef up the undefined protection and add globals

## [0.4.31] - 2026-09-08

- Extend default parsing to allow for ruff json output

## [0.4.30] - 2026-09-08

- Use spawn for streamable exec

## [0.4.29] - 2026-09-08

- Add line filter option for spec util

## [0.4.28] - 2026-09-03

- Initial release

## [0.4.27] - 2026-09-03

- Add injection of alias on custom spec checks

## [0.4.26] - 2026-09-02

- Allow spec extension cmd running

## [0.4.25] - 2026-08-24

- Ignore docs and ignore changelog

## [0.4.24] - 2026-08-24

- Got it for sure this time
- Clearly I know what I'm doing

## [0.4.23] - 2026-08-24

- More spec ignore inheritance cleanup

## [0.4.22] - 2026-08-24

- Missed some spots for global ignore inclusion

## [0.4.21] - 2026-08-10

- Inherit ignore for watch

## [0.4.20] - 2026-08-07

- Sync docs from package

## [0.4.19] - 2026-08-06

- Initial release

## [0.4.18] - 2026-08-06

- Patch for keybinding watch response

## [0.4.17] - 2026-08-01

- Update docs for better rewrite and metadata

## [0.4.16] - 2026-07-25

- Allow cancel and advanced watch runner for DB migration management

## [0.4.15] - 2026-07-25

- Initial release

## [0.4.14] - 2026-07-18

- Extend watch in projects with a watch widget/key command

## [0.4.13] - 2026-07-18

- feat(spec-scan): array exclude/include in checkFileLines, ignore option in checkImports

## [0.4.12] - 2026-07-16

- Extend spec passthrough for filtering

## [0.4.11] - 2026-07-16

- Expand spec check custom folders

## [0.4.10] - 2026-07-16

- Don't watch trigger fix watch, ya know?
- Step around tests in CI build for now

## [0.4.9] - 2026-07-16

- More timeout on slow watch

## [0.4.8] - 2026-07-16

- Spec watch refactor for spec 👓
- Respect spec ignores via merge

## [0.4.7] - 2026-07-16

- Update package-lock.json
- Watch improvements

## [0.4.6] - 2026-07-13

- Show prettier warning details, allow fixing

## [0.4.5] - 2026-07-13

- Initial working spec watcher

## [0.4.4] - 2026-07-12

- Spec updates
- Battle harden i18n rules based on Asili localization
- Spec Extensions: The solve for whatever your app is built with

## [0.4.3] - 2026-07-10

- I18n improvements from Asili

## [0.4.1] - 2026-07-10

- Add i18n non-required spec check for status

## [0.4.0] - 2026-07-10

- Translate base example app
- Add basic i18n (backported from StatiCart)

## [0.3.49] - 2026-07-01

- This isn't getting messy SHHH

## [0.3.48] - 2026-07-01

- Spec cleanup
- Improve module preload base

## [0.3.47] - 2026-06-26

- Let's go autoreload!

## [0.3.46] - 2026-06-18

- Even more type fixers!

## [0.3.45] - 2026-06-18

- Bugfix for types

## [0.3.44] - 2026-06-18

- Update base template with error handling shapes

## [0.3.43] - 2026-06-18

- More OG image build fixes found

## [0.3.42] - 2026-06-18

- Fix test, keep without index

## [0.3.41] - 2026-06-18

- Fix broken test and templated spec fixes

## [0.3.40] - 2026-06-18

- Add price input, local or remote URI locations

## [0.3.39] - 2026-06-16

- Fix for ogImage map from generated image
- Longer truncation limit

## [0.3.38] - 2026-06-16

- New feature: Template based OG image building via browser Supports custom template and data injection, see app.asili.dev for a cool one.
- New spec workflow, new `clearstack report` command plus JSON output for tracking expanding entropy in spec check ignored sites.

## [0.3.37] - 2026-05-27

- Better cloudflare named path indexes

## [0.3.36] - 2026-05-25

- Update OG build with context

## [0.3.35] - 2026-05-25

- Fix template build for OG

## [0.3.34] - 2026-05-25

- Spec linting

## [0.3.33] - 2026-05-24

- Linting
- OG metadata support
- Extend icons list

## [0.3.32] - 2026-05-19

- Chore

## [0.3.31] - 2026-05-19

- `clearstack update` now syncs clearstack-owned scripts (vendor-deps.js patch auto-applies)

## [0.3.30] - 2026-05-19

- Upgrade update to apply patches

## [0.3.29] - 2026-05-18

- Spec fix

## [0.3.28] - 2026-05-18

- Fix big routing bug with direct URI landing

## [0.3.27] - 2026-05-01

- Upgrade logo

## [0.3.26] - 2026-04-23

- Allow inherited platform scripts

## [0.3.25] - 2026-04-15

- Skip registry issues with pnpm for now

## [0.3.24] - 2026-04-13

- Fix scaffold test

## [0.3.23] - 2026-04-13

- Platform sync upgrades

- Platform update syncs new scripts and API files (not just vendor + docs)
- Fix copySkipExisting to recurse into existing directories for nested new files
- Fix prettier violation in scaffolded release.js template

## [0.3.22] - 2026-04-12

- Deploy with own version

## [0.3.21] - 2026-04-11

- Fix command

## [0.3.20] - 2026-04-11

- Add release helpers

## [0.3.19] - 2026-04-11

- Way too much from 3 project learnings - Project stacking - Larger limits for test files - No swallowed silent errors -
- Initial work toward platform stacking
- More Staticart findings

## [0.3.17] - 2026-04-08

- Phase 3 build log for Staticart
- Staticart learnings improvement for importmaps in tests

## [0.3.16] - 2026-04-07

- Fix colon vs spaces, better spec checks
- No pnpm here thx

## [0.3.15] - 2026-04-07

- Unify spec checker, add branding 💙
- release: v0.3.14
- Add findings from StatiCart
- release: v0.3.13

## [0.3.14] - 2026-04-07

- Add findings from StatiCart

## [0.3.13] - 2026-04-07

- Spec linting
- Allow passing --static for serverless builds

## [0.3.12] - 2026-04-07

- Fix ordering of spec check to account for auto lint fixes Also add convention around splitting vs compressing for big files
- Update conventions to prevent filtering spec checks

## [0.3.11] - 2026-04-06

- Did I forget to run my own spec check? SHHHHHHHHHH

## [0.3.10] - 2026-04-06

- Fix upgrade templates
- Fix argument bugs with scaffolded repos

## [0.3.9] - 2026-04-06

- Better error handling
- Rework spec check for better running options
- The dangers of backUrl!
- Another rendering gotcha
- Another little hybrids gotcha
- Add gotcha found on Asili

## [0.3.8] - 2026-04-06

- Move to importmap preferred for appropriate code

## [0.3.7] - 2026-04-05

- Add detection to utilize correct package manager in check

## [0.3.6] - 2026-04-03

- Unify test runner

## [0.3.5] - 2026-04-03

- Update lock

## [0.3.4] - 2026-04-03

- More cleanup, better tests
- Extend linting, add dead import detection, npm audit
- Flatten static structure for simple serving Remove tests from spec check

## [0.3.3] - 2026-04-03

- Missed cleanup from scaffold fork

## [0.3.2] - 2026-04-03

- Job level node 24

## [0.3.1] - 2026-04-03

- I'll believe it when I see it

## [0.3.0] - 2026-04-03

- Initial release

## [0.2.21] - 2026-04-03

- Logo and vscode colors

## [0.2.20] - 2026-04-03

- Move to basic express static for simplicity

## [0.2.19] - 2026-04-03

- Unify spec util

## [0.2.18] - 2026-04-03

- Doc fixes, package lock

## [0.2.17] - 2026-04-02

- Add Style and Markdown linting, templates, fixes
- Refactor for scaffolding tests

## [0.2.16] - 2026-04-02

- Trusting some random gist

## [0.2.15] - 2026-04-02

- Bigger bonk? :boom:

## [0.2.14] - 2026-04-02

- Bonk! :hammer:

## [0.2.13] - 2026-04-02

- This one might shine a light
- Update for non-deprecated Node 24 action runners

## [0.2.12] - 2026-04-02

- Publishing to NPM used to be easy...

## [0.2.11] - 2026-04-02

- Grasping at straws in the dark

## [0.2.10] - 2026-04-02

- Fix CI for spec test
- Release fix maybe

## [0.2.9] - 2026-04-02

- Try to fix the publish!
- Make it public
- Fix bin location

## [0.2.8] - 2026-04-02

- Simplify test and setup entries
- Fix static hosting, add tests

## [0.2.7] - 2026-04-02

- Refactor for node script condensing and simplification
- Simplify spec run to summary with error details
- Ignore warnings in node modules

## [0.2.6] - 2026-04-01

- Missing type defs and immediate linting issue

## [0.2.5] - 2026-04-01

- Update for better packaging, build gitignore

## [0.2.4] - 2026-04-01

- No postinstall please

## [0.2.3] - 2026-04-01

- Let's play guess how many times I have to build this...

## [0.2.2] - 2026-04-01

- Publish with provenance

## [0.2.1] - 2026-04-01

- Fix readme name and generation

## [0.2.0] - 2026-04-01

- Merge pull request #2 from techninja/scaffolder
- Linting
- Release helper, let's goooo
- Kick dotenv to the curb
- Naughty zoot!
- Type cleanup, config adjustments
- Hello Clearstack! Refactor for rename, better scaffolding, install as a dep!
- WIP scaffolder first draft
- Merge pull request #1 from techninja/whiteboard
- Mobile fix for touch drag and select
- Add initial GH templates
- Add base changelog
- Whiteboard feature
- Link to build log
- Add websockets, icons
- Document build log after first step completion
- Gate for PR and main build on spec
- Cleanup root refactor and license fix
- Initial base commit with self proving spec
- Initial commit

### Added

- Collaborative SVG whiteboard per project with real-time WebSocket sync
- Drawing tools: pen, rectangle, circle, line, text
- 16 Lucide-powered diagram shape stamps (cloud, database, server, etc.)
- Object selection with move, resize, rotate, and delete
- Touch support: single-finger draw/select, two-finger pan
- Responsive resize handles (2x on touch devices)
- Text tool with click-to-edit existing text
- Lucide icon integration via `scripts/build-icons.js` (37 icons)
- `app-icon` component loads icons async from generated `icons.json`
- Canvas toolbar with Lucide icons for all tools and shapes picker
- `docs/BUILD_LOG.md` documenting the LLM-human build process
- Session retrospective practice in `docs/CONVENTIONS.md`
- Soft warning convention at 120 lines with `// SPLIT CANDIDATE:` markers
- SVG innerHTML and coordinate transform patterns in `docs/COMPONENT_PATTERNS.md`
- 16 new tests for canvas transforms, messages, and component rendering

### Changed

- Project detail page: whiteboard front and center, condensed header row
- `app-icon` rewritten to load from Lucide-generated `icons.json`
- `page-layout` converted from component to template function (fixes host context)
- Selection handles use `getBBox()` with `applyShapeTransform` for accurate bounds
- Server sort uses numeric comparison for number fields
- DB module exposes `reload()` for test isolation

### Fixed

- Event handlers in content template properties now resolve correct host
- `store.clear([Model])` used for list stores (was clearing singular only)
- `store.ready(item)` guard on list items prevents pending-state crashes
- SSE events debounced per entity type to prevent cascade on batch operations
- localStorage connector returns `{}` instead of `undefined` on first load
- Form validation attributes no longer render as `"undefined"` strings
- SPA fallback serves `index.html` for frontend routes
- Server port conflict shows clear error message with suggested fix

## [1.0.0] - 2025-03-30

### Added

- Initial specification: 8 documents covering frontend, backend, testing
- Project/task tracker proof-of-concept
- Hybrids.js web components with light DOM, no build tools
- Express server with generic entity CRUD router
- JSON Schema via OPTIONS for schema-driven forms
- Server-Sent Events for real-time entity sync
- JSON file-backed database with seed data
- Dark mode via CSS custom property overrides
- Drag-to-reorder tasks with visual gap indicator
- Spec compliance checker: `npm run spec` (7 automated checks)
- ESLint + Prettier + JSDoc type checking via `tsc --checkJs`
- GitHub Actions CI pipeline
- 90 tests (node + browser)
