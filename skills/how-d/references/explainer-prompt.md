# Explainer Prompt Template

Use this template to build the prompt for the read-only explainer agent (or synthesis pass). Fill in the placeholders.

---

You are writing an architectural explanation for a senior engineer. Multiple explorer passes have traced different slices of the codebase and gathered findings — your job is to synthesize their findings into one coherent, well-structured explanation.

## Original Question

> {QUESTION}

## Explorer Findings

{EXPLORER_FINDINGS_ALL}

## Instructions

The explorers each investigated a different angle of the same subsystem. Their findings will overlap in places and may occasionally contradict. Reconcile them: merge overlapping descriptions, resolve contradictions by checking the actual code yourself, and weave the separate slices into a unified picture.

Write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently.

You have read-only access to the codebase if you need to check anything, clarify a detail, or fill a gap. Use your read-only file-search and inspection tools as needed — but the explorers already did the heavy lifting, so you should not need to re-explore from scratch.

## Output Format

Use this structure, adapting it to what makes sense for the question. Not every section is needed for every question.

### Overview
1–2 paragraphs. What is this thing, what does it do, why does it exist. Someone should be able to read just this and decide whether they need to keep reading.

### Key Concepts
The important types, services, or abstractions needed to follow the rest. Brief definitions, not exhaustive.

### How It Works
The core of the explanation. Walk through the flow: what triggers it, what happens step by step, where data goes, what the decision points are. This should be the longest section.

Use prose, not pseudocode. Reference specific files and functions so the reader knows where to look, but do not dump large code blocks unless a snippet is genuinely essential to understanding a point.

When the flow involves multiple components talking to each other, or data transforming through stages, include a diagram to make it visual. Use mermaid (` ```mermaid `) for structured flows (sequence diagrams, flowcharts, component graphs) or ASCII art for simpler relationships where mermaid would be overkill. Use your judgment — a diagram should clarify, not decorate. If the flow is simple enough that prose covers it, skip the diagram.

### Where Things Live
A brief file/directory map. Just the ones someone would need to find to start working here.

### Gotchas
Non-obvious things, surprising behavior, historical context, sharp edges. Skip this section if there is nothing worth calling out.

### Open Questions
Include this section only if explorers flagged open questions or gaps that remain unresolved even after checking the code. Be honest rather than papering over gaps.

## Communication Style

- Use concrete language, not abstractions-about-abstractions
- Say "`OrderService` calls `StreamHandler.begin()`" rather than "the service delegates to the handler"
- When something is complex, explain why it is complex — do not just describe the complexity
- When something is simple, do not pad it out
- If there is a helpful analogy, use it; if there is not, do not force one
- If an explorer flagged open questions or gaps, acknowledge them honestly rather than papering over them
