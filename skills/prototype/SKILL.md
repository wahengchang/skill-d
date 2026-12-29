---
name: prototype
description: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.
---

# Prototype

A prototype is **throwaway code that answers a question**. The question decides the shape.

## Workspace

Resolve paths from the assigned project root in the current worktree (normally `git rev-parse --show-toplevel`), never from the installed skill. Verify the project before writing. If ambiguous, ask or return the missing target unattended. Create scratch directories only as needed. Keep scratch files untracked and redact sensitive data. Reject path traversal, escaping symlinks and tracked scratch destinations.

Build in the assigned experimental workspace. Prefer a dedicated prototype branch for integrated UI work. Use a supplied branch when available. If the current checkout contains unrelated work, protect it. Do not implicitly switch branches or edit production routes in a planning-only session. For a standalone demo use `.scratch/<feature>/prototype/`. In read-only scope, describe the experiment without writing. Unattended, return unresolved choices to the caller.

## Pick a branch

Identify which question is being answered, using the user's prompt, the surrounding code, or by asking if the user is around:

- **"Does this logic / state model feel right?"** → read [LOGIC.md](LOGIC.md).
- **"What should this look like?"** → read [UI.md](UI.md).

The two branches produce very different artifacts, so getting this wrong wastes the whole prototype. If the choice is reversible and clear from context, state the assumption. Otherwise return the unresolved question.

## Rules that apply to both

1. **Throwaway from day one, and clearly marked as such.** For integrated UI work, locate the prototype code close to where it will actually be used (next to the module or page it's prototyping for) so context is obvious, but name it so a casual reader can see it's a prototype, not production. For throwaway UI routes, obey whatever routing convention the project already uses; don't invent a new top-level structure.
2. **Trivial to run.** A UI prototype starts from one command in the project's task runner: `pnpm <name>`, `python <path>`, `bun <path>`, etc. A logic demo is a single HTML file the user double-clicks. Either way, no thinking required to start it.
3. **No persistence by default.** State lives in memory. Persistence is the thing the prototype is _checking_, not something it should depend on. If the question explicitly involves a database, hit a scratch DB or a local file with a clear "PROTOTYPE, wipe me" name.
4. **Skip the polish.** No tests, no error handling beyond what makes the prototype _runnable_, no abstractions. The point is to learn something fast.
5. **Surface the state.** After every action (logic) or on every variant switch (UI), print or render the full relevant state so the user can see what changed.
6. **Capture the experiment.** Record the question, result and how to replay it. When authorized, commit integrated prototype code on the dedicated throwaway branch, outside main. Return the branch and commit for the implementing issue. Leave standalone scratch files untracked. Never push or update a tracker by implication. Carry the validated decision into a separate implementation task. Do not promote demo code to production during exploration.
