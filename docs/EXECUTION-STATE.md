# Cross-environment execution state

Schema v2 — companion to [Master Operating Protocol v2.3](MASTER-OPERATING-PROTOCOL.md). Advisory coordination metadata, not a server lock or evidence ledger.

## Current coordination record

- State: ACTIVE — a new bounded private integration session was accepted after rereading RELEASED/no pending operations at the verified public main base below.
- Current integration owner / session ID: `chatgpt-work-20261202-legacy-integration-05` (ACTIVE; acquired by a non-force expected-base fast-forward from `9b7327b2079e4574d37eff444b89231de1c8c47c`).
- Environment: ChatGPT Work, connected repository-owner account, designated private Library destination, and isolated execution; no desktop UI automation.
- Starting public main: `9b7327b2079e4574d37eff444b89231de1c8c47c`.
- Release base verified before this state update: `9b7327b2079e4574d37eff444b89231de1c8c47c`.
- Work branch: none for canonical documentation; detailed private integration work remains in the designated private Library destination. The original private research repository remains read-only.
- Previous owner/release verified: `chatgpt-work-20261202-legacy-integration-04`, RELEASED with no pending operations in the exact state readback at the starting main SHA.
- Assignment: continue bounded B2 source-to-claim prose reconciliation and a separate conflict-pair body review; reassess one private P0 gap only after checking cited source bodies and source eligibility; continue B3 feature/evidence reconciliation without transferring Korean gameplay claims to Xian. Detailed findings stay private.
- Private phase status at acquisition: B0 complete; B1 partial; B2 in progress; B3 feature/evidence boundary reaffirmed; B4 one P0 gap remains open and other P0 gaps await reassessment; B5 pending; B6 physical laptop/mobile retrieval unverified.
- Privacy boundary: no vault was accessed; no private source text, IDs, claims, media, or detailed findings are present here. No private-derived public specification is proposed.
- Public workstream A: all four P0 gates remain open. Workstream C was not selected while secure private integration is feasible. Workstream D remains planning only; game implementation, tests, and production/save actions remain outside scope.
- Latest verified checkpoint: private integration checkpoint version 5 was reread; private source main and required commit/tree metadata match the recorded snapshot. Detailed refs and findings remain in the private destination.
- Pending operations: bounded private source review is active; no write is currently in flight. The source repository remains read-only.
- Next action: perform a bounded B2 cluster/body review, then a cited-source eligibility review for one private P0 gap; record B3 feature/evidence decisions without claim transfer; consolidate detailed findings in the approved private destination, read back, and release ownership with no pending operations.
- Public production rendering was not independently verified through the supported GitHub deployment fetch surface. State-only commits automatically trigger the repository’s Pages workflow; observe and report workflow outcomes without manually publishing or inferring production rendering. No game implementation, tests, saves, or production-data operation is authorized.

## Update contract

On meaningful claim, checkpoint, release or recovery, record unique session ID, environment, actual authorized workstream and assignment, research hypothesis or acceptance outcome, starting main SHA, branch/workspace, latest verified checkpoint, pending operations, next task and previous release/reconciliation basis. Use ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN and non-force expected-base fast-forward writes; verify readback. Never take over on elapsed time or release with a possibly outstanding write. Preserve meaningful state-only exclusions in authorized durable route history before replacing a record. No secret/private data; see protocol sections 16–19, including 18.1.
