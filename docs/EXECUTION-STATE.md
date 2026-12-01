# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.1](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: ACTIVE — single integration owner for this isolated evidence-only branch; canonical main remains RELEASED.
- Integration owner / session ID: Codex desktop session desktop-codex-20261201T044146Z-01.
- Environment: Windows laptop running Codex Desktop. The active desktop remains off limits to computer-use/UI automation; none was used.
- Public main at claim: 41c2aba39fe5eb521ef7e4323dddb28f312012a6. Latest repository-wide Actions run observed was 46565955969, successful on that exact head and completed before this session; its Pages deploy job also succeeded.
- Assignment: continue genuinely new, independent public Xian evidence routes, prioritizing the open P0 provenance/build questions; compare verified progress with the public Development Plan v5.1 and TGM interface blueprint. Evidence-only: no code, tests, production actions, or game-save interaction.
- Workspace: isolated branch codex/desktop-20261201T044146Z-research, created from the exact main SHA above. No main branch change or promotion is authorized during this session.
- Latest verified durable research checkpoint at claim: full public HANDOFF docs/HANDOFF.md, blob 156e229a1a026d70ee024b281366f9e7d6200796, inherited from verified main.
- Pending operations: none.
- Previous owner release/reconciliation basis: refreshed current EXECUTION-STATE was RELEASED with no outstanding operations; current main and state agreed, public API reads showed no open pull requests or issues, and the isolated branch was created from that exact main.
- Next action: continue new public evidence research; checkpoint only meaningful findings on this branch, verify readback, then release branch ownership. Do not promote to main under the current no-production-actions constraint.
- Private repository: the connected GitHub fetch surface supports public repository resources only, so the three private metadata endpoints are unsupported here. No private request or content access was made; never access vault.json.
- Other restrictions: do not change code, tests, production, saves, STATUS, BACKLOG, plans, blueprints, evidence ledgers or assets. Do not claim full grand-blueprint comparison because the private grand blueprint is not available under the metadata-only boundary.
- No implementation, tests, deployment, production, or game-save operations are pending in this session.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write; never take over on time alone.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
