# Adding an agent

Add one only when the same kind of task keeps coming back and needs its own rules. Otherwise, give the task to an agent you have.

1. Copy the closest file in `.claude/agents/` and rename it. The `name` inside must match the file name.
2. Write the `description` for the chief of staff: when to use this agent, and when not to. Keep it in quotes.
3. Fill in the same three parts: **How you work**, **Hand back**, **Limits**.
4. Give it only the tools it needs with `tools:`. Leave the line out to give it all of them.
5. Add it to the table in `CLAUDE.md`.
6. Run `node scripts/check.mjs`.
7. Try it on one real task before you rely on it.
