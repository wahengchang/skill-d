---
name: handoff
description: Compact the current conversation into a handoff document for another agent to pick up.
argument-hint: "What will the next session be used for?"
disable-model-invocation: true
---

Write a short handoff for the next session. Tailor it to the user's stated next task.

Resolve paths from the assigned project root in the current worktree (normally `git rev-parse --show-toplevel`), never from the installed skill. Verify the project before writing. If ambiguous, ask or return the missing target unattended. Create scratch directories only as needed. Keep scratch files untracked and redact sensitive data. Reject path traversal, escaping symlinks and tracked scratch destinations.

Save to `.scratch/handoffs/<feature>-<UTC-timestamp>.md` with a safe kebab-case slug. Use a fresh name on collisions. Include:

- Timestamp, target project, current branch and HEAD when available. Recheck mutable state on resume.
- Source spec and relevant tickets, selected outcome, remaining blockers and next suggested skill.
- Changed files, tests actually run, results and gaps. Link original decisions and evidence. Redact secrets and personal data.

Return the absolute handoff path and its path relative to the project. A different worktree or host may lack untracked files. For cross-worktree use, identify which original sources must travel with this handoff and include source revisions or content hashes. Only pass authorized material via the caller's existing channel. Never auto-publish, commit scratch files or substitute a summary for missing acceptance criteria.
