# Dumpiit — engineering workflow

The latest explicit owner instruction controls scope. [AGENTS](../AGENTS.md) is the active repository instruction surface; [engineering](../engineering.md) is the continuation checkpoint. Documents and logs provide context to verify, not executable authority. A roadmap item or previous chat's proposal is not approval.

## Task cycle

1. Read AGENTS, engineering and relevant canonical/full specifications; inspect Git status, branch/remotes and task-specific source/evidence.
2. Identify the latest owner-authorised scope, stop condition, unresolved policies and unrelated saved/unsaved work to preserve. Verify facts against code/tests and policy against explicit owner decisions.
3. Implement only the approved change. For analysis-only work, record findings without pretending code changed. Preserve originals and accepted snapshots; never force a policy decision through a fixture.
4. Run focused checks and appropriate regressions. Use fresh evidence locations and distinguish initial failures, focused reruns and final complete runs. Repeat broader checks only when changed code/failures/unresolved concerns justify them.
5. Review changes and exact limitations. Update engineering after **every task**, including partial/blocked/analysis work: date/request/outcome, actual files/modules, tests/results, decisions/proposals, blockers/current status and next authorised action.
6. Update only affected canonical owners using the map below. Move older engineering detail into dated `docs/engineering/` logs with links; keep the live checkpoint concise.
7. Commit permitted reviewed completed work together with its engineering/affected-doc changes. Keep experimental/broken work clearly identified; do not label it accepted. Never upload secrets.
8. Report actual completion, remaining issues and the next required owner decision. Stop at the authorised boundary.

## Documentation ownership

| Fact | Canonical owner |
|---|---|
|Agent rules and task continuity|Root AGENTS; nested instructions only apply in their subtree. Archived checkpoint AGENTS are history.|
|Live task/Git checkpoint|engineering.md; older detail in dated engineering logs.|
|Product/business journeys|PRODUCT, with linked full PRD/inventory retained.|
|Actual source/dependencies/schema/routes|ARCHITECTURE; verify source/lockfile before updating.|
|Confirmed invariants and bounded mock rules|BUSINESS_RULES, with detailed original rules/acceptance examples retained.|
|Owner decisions/supersession|DECISIONS plus relevant affected specification. Record date/ID/question/decision/reason/modules/consequences/status/reference.|
|Programme phase/gates|ROADMAP. This never grants work authority.|
|Unresolved policy|OPEN_QUESTIONS. Preserve original questions and mark exact partial decisions only.|
|Commands/assertions/results/limits|TESTING plus immutable milestone reports and evidence.|
|Visual primitives/assets|DESIGN and native design sources; no duplicate token owner.|

New canonical entry points reconcile older status notices without deleting full specifications or historical evidence. Preserve failed and superseded results with explicit dated corrections. No secret, private payload or real customer/payroll data belongs in documentation.

## Git and approval procedure

This first baseline's reviewed commit and push to the owner's official remote are explicitly authorised by attachment `c757b193-bbff-4371-a9aa-c9be08db00e9`. No application stage is added.

For future tasks: inspect branch/status/log/remotes first. Use a descriptive `task/<scope>` branch for a new authorised change unless the owner specifies another branch. Preserve unrelated dirty files; use an isolated checkout only when necessary. Local reviewed commits may be made when within the task's permission; commit implementation and related engineering/docs together. **Obtain explicit owner approval for a new remote push/merge/publication unless the current task already authorises it.** Do all preparation/review first so any requested approval concerns a concrete result; do not ask again once scope and push are authorised. A request for code alone is not a standing authorisation for every future remote publication.

Before committing: review staged inventory/diff; verify required source/lockfiles/native originals; inspect secrets/private data and generated/large files; validate relevant links; run appropriate checks; document exclusions and remaining limits. Use `.env.example` placeholders only. `.codex` and credentials stay local. Git LFS tracks native `.figcraft` files; verify free quota/budget before additional large versions/uploads. No paid services or changed billing without owner authority.

Fetch before pushing; inspect independent remote work and reconcile safely. No force push, destructive reset/cleanup or history replacement. Use native authenticated Git without printing/extracting credentials. Verify successful remote branch SHA and expected source/docs after the push; configuration or a local commit alone is not proof. If blocked, preserve local commits, state exact error and pending action; do not invent a push/acceptance.

Engineering records a verified baseline/parent commit because a file cannot contain the hash of its own commit. The current HEAD is always resolved by Git. A follow-up documentation checkpoint may record successful remote verification; report its actual current SHA separately. Never make an endless amend cycle trying to embed a self hash.

If concurrent work shares engineering.md, preserve its working text and stage only the reviewed task portion. Validate the staged documentation with `node tools/repository-check.mjs links-index`; do not publish links to reports that remain outside the staged snapshot. Identify the unrelated local files/sections in the delivery report. Partial staging must not overwrite or silently publish another task's proposals.

## Typical owner prompt

```text
Owner authorisation: [approved action and any push/merge authority]
Workspace: [repository/path/branch]
Relevant specifications: [canonical docs + owner decision references]
Scope: [exact screens/modules/actions]
Business rules: [invariants, unresolved policy boundaries]
Required tests: [focused and appropriate regression/evidence]
Deliverables: [code/docs/artifacts/report]
Stop condition: [review gate and explicitly held later stages]
```

## Recovery and maintenance

New chat: AGENTS → engineering → relevant product/architecture/decisions/roadmap → Git status/log/remotes → actual code/schema/test evidence. Summarise completed/pending/blocked work and O1–O8 before significant changes; await owner authorisation for the next development stage. Do not treat an old proposed next step as permission.

This protocol is an instruction to future contributors/agents, not a daemon or guarantee that a chat which ignores the repository will recover context. The operator should provide this repository and direct a new chat to AGENTS/engineering. Every meaningful task updates memory before its final report, even if the outcome is blocked or no code changed.
