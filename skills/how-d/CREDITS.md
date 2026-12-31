# Credits

`how-d` is adapted from [Lauren Tan](https://github.com/poteto)'s [`how`](https://github.com/poteto/how) skill (MIT License, Copyright (c) 2026 Lauren Tan), based on upstream commit [`b1ef42969ea7a2bb50aa26c2480274828a0385e7`](https://github.com/poteto/how/tree/b1ef42969ea7a2bb50aa26c2480274828a0385e7).

## Adaptations for `skill-d`

- Renamed the skill identifier to `how-d` and added `agents/openai.yaml` metadata to match `skill-d` packaging conventions.
- Removed Cursor-specific plugin packaging, hardcoded subagent types, and fixed model names.
- Generalized read-only multi-agent dispatch to work across platforms supporting parallel subagents or Orca workers under the active environment's model policy, with a clean staged single-session fallback when delegation is unavailable.
- Preserved the upstream Explain and Critique workflows, prompt templates, six-lens architectural critique rubric, and four-tier Lead Judgment rubric.
