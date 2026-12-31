---
name: how-d
description: "Explain how something works in this codebase by exploring actual code and producing a clear architectural explanation. Optionally critique the architecture for issues."
metadata:
  credits:
    skill: how
    author: Lauren Tan
    url: "https://github.com/poteto/how/tree/b1ef42969ea7a2bb50aa26c2480274828a0385e7/skills/how"
---

# How-D

Read-only. Explore the assigned project in the current worktree to answer "how does X work?" questions. Produce clear architectural explanations at the level of a senior engineer onboarding onto a subsystem — enough to build a working mental model, not so much that it reads like annotated source code.

Two modes:

1. **Explain** (default) — explore the codebase and produce a clear explanation
2. **Critique** — explain first, then run independent architectural critics to identify architectural issues

Do not modify project files or create scratch artifacts during this workflow. If the project includes a `GLOSSARY.md` or ADRs in the explored area, read them to align terminology and surface historical rationale.

## Delegation and Fallback

This skill works across hosts (Codex, OpenCode, Claude Code, Orca workers, and similar environments):

- **When parallel read-only subagents or workers are permitted and supported**, spawn Explorers and Critics in parallel in a single turn, keeping every delegated agent strictly read-only and following the active environment's or project's model policy.
- **When subagents or workers are unavailable or not permitted**, run the same workflow in staged passes within the current session: for complex questions, explore each angle thoroughly one slice at a time before synthesizing; for Critique Mode, run a dedicated skeptical code-reading pass against the rubric and note that multi-critic / multi-model independence was unavailable.

## Explain Mode

### Step 1 — Understand the Question and Assess Complexity

Parse what the user is asking about. They might say:

- "How does message virtualization work?" — a subsystem
- "How do we handle billing for on-demand usage?" — a feature flow
- "How is the auth service structured?" — an architectural overview
- "Walk me through what happens when a user sends a message" — a runtime trace

Identify the scope. If it is ambiguous, make your best guess and state your interpretation before exploring. Do not block on clarifying questions — explore and let the user redirect if you are off.

**Assess complexity to decide the approach:**

- **Simple** (a single module, a small utility, a narrow question like "how does function X work"): Skip parallel explorers entirely. Explore and explain in a single read-only pass. Go directly to Step 2b.
- **Complex** (a subsystem spanning multiple files/services, a cross-cutting feature, a full architectural overview): Decompose into parallel exploration angles first, then synthesize. Go to Step 2a.

When in doubt, lean toward the simple path — you can always fan out to parallel explorers if a single pass hits a wall.

### Step 2a — Explore (complex questions only)

Decompose the question into 2–4 non-overlapping exploration angles. Each angle should cover a distinct slice of the subsystem so explorers do not duplicate work. For example, if the question is "how does message virtualization work?", you might split into:

- Explorer 1: the data model and state management
- Explorer 2: the rendering pipeline and DOM interaction
- Explorer 3: the scroll/measurement infrastructure

The right decomposition depends on the question — use your judgment. For narrow questions, 2 explorers is fine. For broad subsystems, use up to 4.

When parallel read-only subagents or workers are available, dispatch all explorers in a single turn (read-only, following the active environment's or project's model policy). Otherwise, execute each exploration angle as a separate staged read-only pass in the current session before synthesizing.

Each explorer gets the base prompt from [references/explorer-prompt.md](references/explorer-prompt.md), plus a specific exploration angle telling it which slice to focus on. Each explorer must:

- Start broad: locate relevant directories and search for key types, interfaces, or class names
- Follow the thread: once an entry point is found, trace the call chain — callers, callees, data flow, type definitions
- Read the actual code; never guess from file names
- Stop when it can describe the full path from input to output (or trigger to effect) without hand-waving any step
- Note anything surprising, non-obvious, or easy for a newcomer to get wrong

Each explorer returns structured findings using the six sections in [references/explorer-prompt.md](references/explorer-prompt.md) (`Components Found`, `Flow`, `Files Read`, `Boundaries`, `Non-Obvious Things`, and `Open Questions`). Overlap between explorers is fine — the synthesis step will reconcile it.

Then proceed to Step 3.

### Step 2b — Direct Explain (simple questions)

Explore and explain in a single read-only pass. If delegating to a single read-only subagent is permitted and helpful, spawn one read-only explainer; otherwise run the pass directly in the current session.

Read [references/explainer-prompt.md](references/explainer-prompt.md) for the communication style and output format — follow the same structure, exploring the actual code directly without prior explorer reports.

Proceed to Step 4.

### Step 3 — Synthesize (complex questions only)

Once all explorers have returned (or all staged exploration passes are complete), synthesize their findings into one coherent explanation using a single read-only explainer (delegated as a read-only subagent when supported, or executed as a dedicated synthesis pass in the current session).

Read [references/explainer-prompt.md](references/explainer-prompt.md) for the full prompt template. The explainer receives all explorers' findings, merges overlapping descriptions, resolves contradictions by re-reading the actual code itself, and weaves the separate slices into a unified picture.

### Step 4 — Present

Take the explainer's output and present it to the user. You may lightly edit for clarity or add context from the conversation, but do not substantially rewrite — the explainer's communication is the product.

### Output Format

The explanation should follow this structure, adapting it to what makes sense for the question. Not every section is needed for every question.

**Overview** — 1–2 paragraphs. What is this thing, what does it do, why does it exist. Someone should be able to read this and decide whether they need to keep reading.

**Key Concepts** — The important types, services, or abstractions. Brief definition of each, not exhaustive — just the ones needed to understand the rest.

**How It Works** — The core of the explanation. Walk through the flow: what triggers it, what happens step by step, where data goes, what the decision points are. Use prose, not pseudocode. Reference specific files and functions so the reader can inspect them, but do not dump code blocks unless a specific snippet is genuinely necessary to understand the point.

**Where Things Live** — A brief map of the relevant files/directories. Not every file — just the ones someone needs to find to start working in this area.

**Gotchas** — Things that are non-obvious, surprising, or likely to trip someone up. Historical context that explains why something looks weird. Known sharp edges. If explorers flagged open questions or gaps that remain unresolved after checking the code, acknowledge them honestly rather than papering over them.

## Critique Mode

Triggered when the user asks for architectural issues, problems, or improvements — not just understanding.

### Step 1 — Explain First

Run the full Explain Mode flow above (Steps 1–4). You need to understand the architecture before you can critique it.

### Step 2 — Spawn Independent Critics

After the explanation is complete, run independent read-only architectural critics:

- **When parallel read-only subagents or workers are permitted and supported**, dispatch 2–3 independent critics in parallel in a single turn (for example: Critic A, Critic B, Critic C). Where the host environment and project model policy allow, assign distinct models or model families across critics to get genuinely independent perspectives, and escalate reasoning depth when the architecture warrants deeper analysis.
- **When delegation is unavailable**, perform a dedicated skeptical read-only critique pass yourself by re-reading the relevant code against the rubric, and explicitly note that independent multi-critic review was unavailable.

Read [references/critic-prompt.md](references/critic-prompt.md) for the prompt template. Each critic receives:

1. The explanation from Step 1 (so it can orient quickly without re-exploring from scratch)
2. The relevant file paths (so it reads the actual code and forms its own judgment)
3. The six-lens architectural critique rubric from [references/critique-rubric.md](references/critique-rubric.md)

Critics focus strictly on architectural issues (not line-level review or style nits), and an empty critique is a valid outcome when the architecture is sound.

### Step 3 — Lead Judgment

Act as a pragmatic lead, not a passive aggregator. Review the critics' findings against the actual code and categorize each finding:

- **Act on** — Architectural problems worth fixing now
- **Consider** — Real concerns, but the cost/benefit is unclear
- **Noted** — Valid observations, low priority
- **Dismissed** — Wrong, missing context, or style preference

Present the explanation first (from Step 1), then the critique verdict below it. The explanation must stand on its own — someone who only wants to understand the system should not have to wade through critique.
