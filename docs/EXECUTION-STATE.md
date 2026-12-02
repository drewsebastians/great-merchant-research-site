# Cross-environment execution state

Schema v2 — companion to [Master Operating Protocol v2.3](MASTER-OPERATING-PROTOCOL.md). Advisory coordination metadata, not a server lock or evidence ledger.

## Current coordination record

- State: ACTIVE — a new bounded private integration session is underway after verifying the exact RELEASED/no-pending state at the starting main SHA below.
- Current integration owner / session ID: `chatgpt-work-20261202-legacy-integration-06` (claimed by a non-force expected-base fast-forward from `3ed371d0965e1dbfea4e262fa96066b558dd1a8b`).
- Environment: ChatGPT Work with connected GitHub and Library services plus isolated execution; no active desktop UI automation.
- Starting public main: `3ed371d0965e1dbfea4e262fa96066b558dd1a8b`.
- Release base verified before claim: `3ed371d0965e1dbfea4e262fa96066b558dd1a8b`; the preceding owner `chatgpt-work-20261202-legacy-integration-05` had released with no pending operations in the exact state readback.
- Work branch: none for canonical research; detailed private integration results remain in the designated private Library destination, and the original private source repository remains read-only.
- Assignment: continue a bounded B2 claim/prose reconciliation; retain source, server, patch, author-lineage, calculation, and route distinctions; continue B3 only at feature/evidence level; reassess B4 only after cited-source and eligibility checks. Detailed private findings remain private.
- Private phase status at acquisition: B0 access and destination checks complete; B1 partial; B2 in progress; B3 boundary reaffirmed; B4 remains open; B5 pending; B6 physical laptop/mobile retrieval unverified.
- Privacy boundary: no vault was accessed; no private source text, identifiers, claims, media, or detailed findings are recorded here. No private-derived public specification is proposed.
- Latest verified checkpoint: public protocol, full HANDOFF, current plans, route history, latest Actions state, private source ref/tree metadata, and Library version 5 were refreshed. The current conversation and version-5 record do not contain recoverable detailed session-05 findings; the exact prior B2 slice, partial conflict edge, and P0 identifier remain unknown. No details are inferred or written to public history.
- Public workstream A: all four P0 gates remain open. No new public-source work is selected while normal private access and verified persistence remain feasible. Workstream D remains planning only; game implementation, tests, saves, and manual production actions remain outside scope.
- Pending agent operations: this private B2 session is active; no write is currently in flight. The source repository remains read-only.
- Next action: complete a bounded, separately tracked unassigned-claim prose batch while avoiding known completed source-body work; write detailed results only to the approved private Library file using its exact current-version guard, read back to verify persistence, then release ownership with no pending operations.
- Pages behavior: this state-only commit automatically triggers the Pages workflow; observe and report the run without claiming production rendering is verified.
- Restrictions preserved: no desktop UI automation; no vault access; private source repository read-only; no private findings in public repository; no game implementation, tests, saves, or manual production actions.

## Update contract

On meaningful claim, checkpoint, release or recovery, record unique session ID, environment, authorized workstream, starting main SHA, branch/workspace, latest verified checkpoint, pending operations, next task, and release/reconciliation basis. Use ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN and non-force expected-base fast-forward updates; verify readback. Never take over based on elapsed time or release while a write may still be in flight. Keep operational history free of private evidence; preserve only state and route exclusions permitted by the protocol.
