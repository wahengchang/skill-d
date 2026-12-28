---
name: to-spec
description: "Turn an agreed discussion into a local .scratch/<feature>/spec.md. Use for a feature spec before ticket breakdown."
disable-model-invocation: true
---

This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know.

Resolve paths from the assigned project root in the current worktree (normally `git rev-parse --show-toplevel`), never from the installed skill. Verify the project before writing. If ambiguous, ask or return the missing target unattended. Create scratch directories only as needed. Keep scratch files untracked and redact sensitive data. Reject path traversal, escaping symlinks and tracked scratch destinations.

Use a stable kebab-case feature slug, reserving `reports` and `handoffs` for shared output. Reuse the supplied feature directory or an unambiguous existing match. Keep unrelated features separate.
Write only `.scratch/<feature>/spec.md`. No setup, tracker access, issue creation or status changes are required. Read any prior spec, sibling `decisions.md` and supplied decisions first. Preserve original sources, human edits and settled decisions. Mark open questions and assumptions separately. Never promote a suggestion to a decision.

## Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect any ADRs in the area you're touching.

2. Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better - the ideal number is one.

Reuse test boundaries already agreed in the input. If a consequential choice is missing, list it under Open Questions. Unattended, return the specific blocker with a draft rather than waiting.

3. Update the spec in place using the template below. Omit empty sections. Preserve explicit scope and exclusions. Include observable acceptance criteria and how to check them. If incoming changes contradict accepted requirements, retain both sources and flag the conflict. Report the project-relative path, unresolved decisions and next possible step. Stop before ticketing.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

Number the user stories needed to cover distinct behaviours. Use this format when helpful.

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending
</user-story-example>

## Acceptance Criteria

Give each observable behaviour a stable ID, expected result and way to verify it. Include relevant failure cases.

## Implementation Decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

## Testing Decisions

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope

A description of the things that are out of scope for this spec.

## Decisions and sources

Record the agreed choice, why it matters and a retrievable source. Redact secrets and private material.

## Open Questions

List each unresolved choice and which work depends on it.

</spec-template>
