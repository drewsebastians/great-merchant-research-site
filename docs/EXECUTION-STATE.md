# Cross-environment execution state

Schema v2 — companion to [Master Operating Protocol v2.3](MASTER-OPERATING-PROTOCOL.md). Advisory coordination metadata, not a server lock or evidence ledger.

## Current coordination record

- State: ACTIVE — the prior session is verified RELEASED with no pending operations; this session has claimed the integration window for authorized private work.
- Current integration owner / session ID: `chatgpt-work-20261202-legacy-integration-04` (active; no prior operation remains outstanding).
- Environment: ChatGPT Work, connected repository-owner account, designated private Library destination, and isolated execution; no desktop UI automation.
- Starting public main: `d390f94ffd43093d2564133934d0fbf5c8a45e2a`.
- Release base verified before this state update: `1480387c0748598c79a7504896d1bcf9038703c6`.
- Work branch: none for canonical documentation; detailed private integration work remains in the designated private Library destination. The original private research repository remains read-only.
- Previous owner/release verified: `chatgpt-work-20261202-legacy-integration-03`, RELEASED with no pending operations on the starting main.
- Assignment: resume bounded B2 source-to-claim reconciliation; check cited source bodies before B4 private P0 reassessment; continue B3 feature/evidence mapping without transferring Korean gameplay claims to Xian. Detailed findings stay private.
- Private phase status: B0 complete; B1 partial; B2 in progress; B3 feature-level boundary established and further mapping in progress; B4 pending source-body checks; B5 pending; B6 physical laptop/mobile retrieval unverified.
- Privacy boundary: no vault was accessed; no private source text, IDs, claims, media, or detailed findings are present here. No private-derived public specification is proposed.
- Public workstream A: all four P0 gates remain open. Workstream C was not selected while secure private integration is feasible. Workstream D remains planning only; game implementation, tests, and production/save actions remain outside scope.
- Latest verified checkpoint: prior private integration checkpoint read at its current Library version; private source snapshot metadata and the non-vault inventory were reverified. Specific refs and findings remain in the private destination.
- Pending operations: none at claim. No repository write or private checkpoint write is currently in flight.
- Next action: inspect a bounded batch of claims not assigned to the article registry against the article prose and cited source bodies, then checkpoint the classification privately; only afterward reassess the related P0 gap.
- Public production rendering was not independently verified through the supported GitHub deployment fetch surface. No production action occurred.

## Update contract

On meaningful claim, checkpoint, release or recovery, record unique session ID, environment, actual authorized workstream and assignment, research hypothesis or acceptance outcome, starting main SHA, branch/workspace, latest verified checkpoint, pending operations, next task and previous release/reconciliation basis. Use ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN and non-force expected-base fast-forward writes; verify readback. Never take over on elapsed time or release with a possibly outstanding write. Preserve meaningful state-only exclusions in authorized durable route history before replacing a record. No secret/private data; see protocol sections 16–19, including 18.1.
