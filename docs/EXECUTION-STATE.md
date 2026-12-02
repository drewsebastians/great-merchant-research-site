# Cross-environment execution state

Schema v2 — companion to [Master Operating Protocol v2.3](MASTER-OPERATING-PROTOCOL.md). Advisory coordination metadata, not a server lock or evidence ledger.

## Current coordination record

- State: ACTIVE — B2 private article-body audit and feature-to-evidence reconciliation.
- Current integration owner / session ID: `chatgpt-work-20261202-legacy-integration-03`.
- Environment: ChatGPT Work, connected repository-owner account, verified private Library workspace, and isolated execution; no desktop UI automation.
- Starting public main: `00e0de10fb851a382d358f130910033625b2d1ec`.
- Work branch: none for canonical documentation; the original private research repository remains read-only.
- Previous owner/release verified: `chatgpt-work-20261202-legacy-integration-02`, RELEASED with no pending operations on the starting main.
- Assignment: continue B2 from the pinned private snapshot; audit actual article bodies in bounded batches against source/claim scope and conflict metadata, then refine the private feature-to-evidence crosswalk.
- Private phase status: B0 complete; B1 partial; B2 in progress; B3 initial scope crosswalk complete; B4 partial; B5 pending; B6 partial. Full article/claim audit and independent laptop/mobile retrieval remain incomplete.
- Privacy boundary: no vault was accessed; no private source text, IDs, claims, media, or detailed findings are present in public GitHub. Detailed records remain in the approved private destination.
- Workstream A: four public P0 gates remain open; 0 resolved. Workstream C: eligible public evidence-only gap research if B becomes blocked. Workstream D: planning only; game implementation, tests, and production/save actions remain blocked.
- Latest verified checkpoint: the prior private inventory/catalog record was read back from the owner-only Library destination; the canonical source remains read-only.
- Pending operations: none after the expected-base fast-forward and exact readback of this claim record.
- Next action: inspect article bodies in bounded batches, validate version/server scopes and conflicts against the canonical research record, then preserve the audit and updated private crosswalk in the approved private destination. Do not claim full integration until the inventory, audit, blueprint, confidentiality, and retrieval gates pass.
- Public production rendering was not independently verified through the supported GitHub deployment fetch surface. No production action occurred.

## Update contract

On meaningful claim, checkpoint, release or recovery, record unique session ID, environment, actual authorized workstream and assignment, research hypothesis or acceptance outcome, starting main SHA, branch/workspace, latest verified checkpoint, pending operations, next task and previous release/reconciliation basis. Use ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN and non-force expected-base fast-forward writes; verify readback. Never take over on elapsed time or release with a possibly outstanding write. Preserve meaningful state-only exclusions in authorized durable route history before replacing a record. No secret/private data; see protocol sections 16–19, including 18.1.
