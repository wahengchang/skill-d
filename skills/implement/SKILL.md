---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement only the assigned work. Start with the original request, local ticket and linked spec, or a supplied issue or snapshot. No tracker setup is required.

1. Verify the target project, worktree, branch and base. Record the starting HEAD and existing edits. Use the assigned checkout. Leave unrelated changes intact. Do not create another workspace or switch branches implicitly.
2. Read the original scope, constraints, acceptance checks and dependencies. Local tickets live under `.scratch/<feature>/issues/` in the planning worktree. Another worktree may lack those files. If the assigned source is missing or conflicting, request the original or an authorized snapshot. Verify prerequisites are present in the actual base. A sibling ticket or open PR alone proves nothing. Unattended, return the specific blocker and stop affected work.
3. For behaviour changes, load `tdd`. If the host lacks a Skill tool, read the corresponding installed SKILL.md for each required skill. Report missing capabilities rather than claiming that a skipped check passed. Use `diagnosing-bugs` for hard failures. Work in vertical slices. For documentation or visual-only changes choose relevant checks and explain the evidence.
4. Run focused checks during implementation and applicable project checks at the end. Request a **local changes** review from `code-review` against the agreed task starting commit, including staged, unstaged and new task files. Address verified findings and rerun affected checks. Identify who participated in implementation. Keep this review separate from any review of a published PR.
5. Follow the caller's delivery instructions. Commit only assigned changes when authorized. Keep `.scratch/` out of Git. Use `pr` for the description when requested. Never infer permission to push, publish, merge, change tracker state or start another ticket from this skill.
6. Return the outcome, branch and revision or local diff, evidence per criterion, checks skipped and remaining blockers. Include a PR URL only if one exists.
