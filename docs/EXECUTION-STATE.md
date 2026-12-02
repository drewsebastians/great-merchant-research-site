# Cross-environment execution state

Schema v2 — companion to [Master Operating Protocol v2.3](MASTER-OPERATING-PROTOCOL.md). Advisory coordination metadata, not a server lock or evidence ledger.

## Current coordination record

- State: RELEASED — the bounded inventory/catalog checkpoint is complete; full legacy integration remains partial.
- Last integration owner / session ID: `chatgpt-work-20261202-legacy-integration-02`.
- Environment: ChatGPT Work, connected repository-owner account, local execution tools, and private Library; no desktop UI automation.
- Starting public main: `0fba08b36149feeb13e0e7ea9f4e94ef9f98135a`.
- Ownership-claim checkpoint: `97750cfa90bc059263b99e21f65732871d80aeb9`.
- Final work branch: `codex/work-20261202-legacy-integration-02`.
- Assignment completed for this session: prepare and read back a private non-vault file manifest and canonical article retrieval catalog; retain the original legacy repository as read-only.
- Private phase status: B0 complete; B1 partial; B2 in progress; B3 initial scope crosswalk complete; B4 partial; B5 pending; B6 partial. Full article-body/claim audit and independent laptop/mobile retrieval remain incomplete.
- Privacy boundary: no vault was accessed; no private source text, IDs, claims, media, or detailed findings were added to public GitHub. Detailed records remain in the approved private destination.
- Workstream A: four public P0 gates remain open; 0 resolved. Workstream C: eligible public evidence-only gap research. Workstream D: planning only; game implementation, tests, and production/save actions remain blocked.
- Latest public operational checkpoint: [Legacy Integration Plan](LEGACY-INTEGRATION-PLAN.md) and this file.
- Pending operations: none after the expected-base fast-forward and exact readback of this release commit.
- Next action: resume B2 from the pinned private snapshot; inspect article bodies in bounded batches, validate source/claim scopes and contradictions, then extend the private feature-to-evidence map. Do not claim full integration until all authorized audit, confidentiality, and retrieval gates pass.
- Public production rendering was not independently verified through the supported GitHub deployment fetch surface. No production action occurred.

## Update contract

On meaningful claim, checkpoint, release or recovery, record unique session ID, environment, actual authorized workstream and assignment, research hypothesis or acceptance outcome, starting main SHA, branch/workspace, latest verified checkpoint, pending operations, next task and previous release/reconciliation basis. Use ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN and non-force expected-base fast-forward writes; verify readback. Never take over on elapsed time or release with a possibly outstanding write. Preserve meaningful state-only exclusions in authorized durable route history before replacing a record. No secret/private data; see protocol sections 16–19, including 18.1.
