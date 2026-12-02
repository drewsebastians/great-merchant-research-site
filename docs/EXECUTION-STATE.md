# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.1](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: ACTIVE — public-source screening is in progress; no external or shared write is pending.
- Last owner / session ID: ChatGPT Work Mobile session `work-mobile-research-20261202-01`; active on the isolated research branch.
- Previous owner / release basis: refreshed target-branch state blob `13e9a665932989e29466e3582f2ed2872fe0de42` at `5f9ff276c0918767a44a34f947b85b96cb7bdbe9` states RELEASED with no pending operation. Current main state at `41c2aba39fe5eb521ef7e4323dddb28f312012a6` also states RELEASED/no pending. The prior branch release and current refs were reconciled before this claim.
- Environment: ChatGPT Work Mobile with connected public GitHub and web-search tools. No desktop UI automation is used.
- Public main at claim: `41c2aba39fe5eb521ef7e4323dddb28f312012a6`. Repository-wide Actions run `46565955969` completed successfully on that exact main SHA; this session has not started a workflow.
- Authorized assignment: investigate only genuinely new independent public sources or newly accessible first-party routes relevant to the four open P0 gates. Preserve all HANDOFF exclusions and server/client distinctions. No code, tests, production/save actions, private access, vault access, source-media copying, or no-result HANDOFF commit.
- Workspace: isolated branch `codex/desktop-20261201054027UTCZ-research`, claimed from expected base `5f9ff276c0918767a44a34f947b85b96cb7bdbe9` by this coordination update; public main remains unchanged.
- Claim basis and controlling reads: refreshed main and research-branch refs and exact EXECUTION-STATE files; read current Master Operating Protocol v2.1, complete branch HANDOFF, public Development Plan v5.1 and interface blueprint v1, plus current README, STATUS, BACKLOG, UI fidelity review, HUD evidence ledger, Inventory/Status evidence and Daily Workflow Prompts. Current main and branch tree metadata each contain 58 entries; open PRs and issues are empty. Latest repository-wide Actions run `46565955969` succeeded on main `41c2aba39fe5eb521ef7e4323dddb28f312012a6`. Pages/deployment endpoints are unsupported by the connected GitHub fetch surface.
- Latest verified research checkpoint: branch HANDOFF blob `5a9ba2323cfaff417544996cc82f5ecca072a680` at starting head `5f9ff276c0918767a44a34f947b85b96cb7bdbe9`; all four P0 gates remain open. No new source route has yet been screened in this session.
- Pending operations: none. No external operation is pending.
- Next action: screen only genuinely new independent public routes against the full HANDOFF; if none qualifies, release with a coordination-only state update and exact readback.
- Private repository: no private request or private-content access is authorized or planned in this session. Never access `vault.json`.
- Other restrictions: keep main unchanged; do not change code, tests, UI, assets, rules, STATUS, BACKLOG, plan, blueprint, evidence ledgers, production data, or game saves. Do not claim comparison with the inaccessible private grand blueprint. Do not make a no-result HANDOFF commit. No implementation, test, deployment, production, or game-save operation is pending.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
