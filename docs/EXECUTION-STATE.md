# Cross-environment execution state

Schema v1 — companion to [Master Operating Protocol v2.1](MASTER-OPERATING-PROTOCOL.md).
Advisory coordination metadata, not an enforced lock or evidence ledger. Use current main, protocol and full [HANDOFF](HANDOFF.md). No private records or secrets.

## Current coordination record

- State: ACTIVE — single integration owner for the current evidence-only session.
- Integration owner / session ID: Codex desktop laptop session laptop-codex-20261201T023850Z-01.
- Environment: Windows laptop running Codex desktop. The active desktop remains off limits to computer-use/UI automation; none was used.
- Public main at claim: cdbbb1a1ef04928090f8052d02249be53a889d70; latest repository-wide Actions run 46552359893 succeeded on this exact head.
- Assignment: continue genuinely new, independent public Xian research routes, prioritizing the open P0 provenance/build questions; compare verified progress with the public Development Plan v5.1 and TGM interface blueprint. Evidence-only: no code, tests, production actions, or game-save interaction.
- Workspace: no isolated branch or worktree; canonical documentation changes are limited to protocol-authorized coordination or otherwise-authorized HANDOFF recovery.
- Latest verified durable research checkpoint: full public HANDOFF docs/HANDOFF.md, blob 156e229a1a026d70ee024b281366f9e7d6200796, to be verified at the checkpoint commit on top of ac9c3c8ab818291c1bae0fb861021bac3b5a8823.
- Pending operations: none.
- Previous owner release/reconciliation basis: refreshed current EXECUTION-STATE was RELEASED with no outstanding operations; refreshed main and state agreed, and public API reads showed no open pull requests or issues.
- Next action: verify the checkpoint readback, then release ownership with a non-force expected-base write.
- Private repository: the connected GitHub fetch surface supports public repository resources only, so the three private metadata endpoints are unsupported here. No private request or content access was made; never access vault.json.
- Other restrictions: do not change code, tests, production, saves, STATUS, BACKLOG, plans, blueprints, evidence ledgers or assets. Do not claim full grand-blueprint comparison because the private grand blueprint is not available under the metadata-only boundary.
- No implementation, tests, deployment, production, or game-save operations are pending.

## Update contract

On meaningful claim/checkpoint/release/recovery, replace the current record using ACTIVE, RELEASED, RECOVERY_REQUIRED or UNKNOWN. Include unique session ID, environment, authorized assignment, starting main SHA, isolated branch/workspace if used, latest verified checkpoint, pending operations, next task and previous owner release/stop confirmation or reconciliation basis. Use non-force expected-base fast-forward writes; verify readback. Never release while an outstanding operation may still write; never take over on time alone.

Keep cumulative public source history and evidence in authorized HANDOFF/evidence records or an approved accessible alternative, not this file. See master protocol section 16 for narrow coordination-write authority, precedence and fallback.
