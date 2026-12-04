# Tech Debt & Candidates

Framework improvements and open questions surfaced across Clearstack projects. These are candidates for future release sessions — not blockers for any specific application unless explicitly adopted there.

## Check runner process isolation

**Observed:** Running the aggregate Clearstack check can restart Compose application and worker containers. A backend test process running concurrently then loses its exec session even though its tests are unrelated.

**Suggested change:** Add a side-effect-free validation mode, or classify checks as read-only versus environment-mutating. The aggregate CI/local validation command should default to read-only checks. Container restart/synchronization should require an explicit scope such as `check runtime-sync`.

**Acceptance idea:** Run Pest concurrently with the read-only aggregate checker and prove the checker never restarts or replaces a container.

## Canonical SQL / timestamped rebuild mode

**Observed:** Some replacement projects keep legacy systems canonical and treat every Clearstack database as a disposable timestamped migration output. Their schema authority is complete `core.sql` / `tenant.sql`; they intentionally do not support dated incremental schema migrations during buildout.

**Suggested change:** Document and optionally scaffold a `schemaMode: canonical-rebuild` project setting. In this mode:

- SQL baselines are the only schema authority.
- FULL creates new timestamped databases.
- Validation gates pointer swaps.
- Rollback selects a previous accepted pointer.
- Incremental migration generators and upgrade commands are omitted.

This should coexist with, not replace, the framework’s eventual owned-data incremental-migration mode.

## Ordered realtime utility

**Observed:** Safety-oriented clients need the same protocol repeatedly: subscribe before fetch, buffer concurrent events, compare monotonic revisions, ignore duplicate/stale events, detect gaps, perform single-flight authoritative recovery, poll while disconnected, and recover again before accepting events after reconnect.

**Suggested change:** Consider a small framework utility with injected transport and snapshot/replay functions rather than app-specific Pusher code. It should remain usable with page-local immutable state and Hybrids stores.

**Required tests:** pre-snapshot events, duplicate/stale revisions, gaps, events during recovery, reconnect, polling, deletion, cleanup during a pending fetch, and wrong-stream rejection.

## Reference-counted subscriptions

**Observed:** Feature code commonly calls channel-wide `unsubscribe()` or event-wide `unbind(event)`. Two components watching the same resource can disconnect each other.

**Suggested change:** Provide a subscription manager that owns one transport subscription per exact channel and reference-counts exact `(event, callback)` bindings. Final callback release should unbind that callback only; final channel release should unsubscribe the channel. Cleanup functions should be idempotent.

This may pair naturally with the ordered realtime utility.

## Hybrids `store.sync()` adapter documentation

**Observed:** Application specifications require `store.sync()` for authoritative realtime replacement, but projects need a stable documented signature, cache behavior, deletion semantics, and a test fake before building a generic adapter.

**Suggested change:** Add one focused section and runnable example covering:

- Replacing one record from an authoritative snapshot.
- Applying an ordered revision.
- Deleting or invalidating a record.
- List invalidation versus direct list splicing.
- Testing synchronization without a browser backend.

## Browser-test asset defaults

**Observed:** Browser tests repeatedly log expected 404s for `app.config.json` and `icons.json`, and some component tests report intentionally undefined support elements. This noise makes real network regressions harder to notice.

**Suggested change:** Let the Clearstack browser-test preset serve minimal default config/icon fixtures and provide a concise helper for registering common support components. Preserve an opt-out test mode that treats unexpected requests as failures.

## Custom check loading diagnostics

**Observed:** A duplicate import in a custom check caused the extension module to fail loading, after which only the built-in check set was available. The warning was easy to overlook and requested custom scopes then appeared merely “unknown.”

**Suggested change:** Treat custom-check load failure as fatal for aggregate runs and include the source file plus parser error prominently. When a requested scope belongs to a failed extension, report that causal failure rather than only listing built-in scopes.

## New stack recipes

**Observed:** As Clearstack matures, the fullstack and static templates cover the original use cases but not emerging patterns — multi-tenant SaaS backends, strangler-fig replacements alongside legacy apps, or Laravel/PHP API backends paired with the no-build frontend.

**Suggested change:** Review existing project buildouts (EM, Asili, StatiCart) and extract reusable recipe scaffolds or documented starter patterns for the most common new shapes. Consider whether recipes belong as named templates (`clearstack init --recipe laravel-api`) or as a separate recipes doc.

## Node server `.component.[js|css]` auto-import

**Observed:** Every Clearstack project manually registers component JS and CSS in `index.html` via `<script type="module">` and `<link rel="stylesheet">` tags. As component counts grow this becomes maintenance overhead and a common source of spec drift (component file exists but import missing).

**Suggested change:** Spec and implement a convention where the Express dev server (and the static build step) automatically discovers and injects `*.component.js` and `*.component.css` files from `src/components/`. The spec should define discovery order, how it interacts with existing manual imports, and what the modulepreload build step does with auto-discovered entries. The spec check should flag components that exist on disk but are absent from both auto-discovery and manual imports.

## Long-running worker code freshness

**Observed:** A queue worker retained the previous `MigrationHandler` class after source files changed. A later FULL run therefore used the old entity order until the worker was explicitly restarted.

**Suggested change:** Add an optional development worker supervisor that restarts workers when the application content hash changes, or have the Clearstack runtime-sync check compare worker boot hash with current source hash and fail loudly. Do not silently restart workers from a read-only validation command; expose the restart as an explicit action.

## Ordered realtime utilities validated in EM

The EM Task/TaskRun integration validates the proposed generic mechanisms:

- Exact callback and channel reference counting.
- Subscribe-before-fetch buffering.
- Monotonic revision handling.
- Duplicate/stale suppression.
- Gap, reconnect, authorization-error, and polling recovery.
- Ordered deletion and authoritative 404 handling.
- Abortable cleanup and resource switching.
- Immutable page-local adapters and an injectable Hybrids adapter boundary.

Candidates to extract after the EM Response integration confirms tenant/site safety-resource needs. Framework version should keep transport, snapshot, replay, and state adapters injected rather than depending on EM APIs directly.

---

_Add concrete reproductions, framework decisions, and release references beneath each section as they are handled. Keep app-specific implementation details in the app repository; only generalized mechanisms belong here._
