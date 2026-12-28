---
name: grill-with-docs
description: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
disable-model-invocation: true
---

Use the installed `grilling` and `domain-modeling` skills together, loading their SKILL.md instructions directly if the host lacks a Skill tool. Resolve facts from the project. Keep confirmed decisions distinct from proposals. When unattended, return the material open questions to the caller.

Resolve paths from the assigned project root in the current worktree (normally `git rev-parse --show-toplevel`), never from the installed skill. Verify the project before writing. If ambiguous, ask or return the missing target unattended. Create scratch directories only as needed. Keep scratch files untracked and redact sensitive data. Reject path traversal, escaping symlinks and tracked scratch destinations.

For exploration keep resolved terms, decisions with source and rationale, and open questions in `.scratch/<feature>/decisions.md`. Reuse the feature slug, preserve earlier decisions and mark reversals. During a read-only discussion return notes inline. Publish to project domain docs only when the task includes that scope. Do not create tickets or launch implementation.
