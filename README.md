# ai-team-starter

[![test](https://github.com/mustashar-dz/ai-team-starter/actions/workflows/test.yml/badge.svg)](https://github.com/mustashar-dz/ai-team-starter/actions/workflows/test.yml)

A folder that turns Claude Code into a small team for a small company: five agents, one coordinator, and an owner who approves everything that leaves.

![A document passes from writer to designer, developer, qa and finance](preview.webp)

It is plain Markdown. There is no service to run and nothing to install.

## Start

1. Press **Use this template**, or download the folder.
2. Fill in the lines in brackets in `CLAUDE.md`.
3. Open the folder in Claude Code and ask for something real:

> We need a page for our new repair service. Prepare it.

The main session splits the work, sends each part to the right agent and comes back to you at each approval.

## What is inside

```
CLAUDE.md                 the company, the team, the rules everyone follows
.claude/agents/           developer, designer, writer, qa, finance
.claude/skills/           weekly-review: one page from the journal and the backlog
team/workflows.md         who hands what to whom, and where it stops for approval
team/decisions.md         what was decided, so nobody reopens it by accident
team/new-agent.md         how to add an agent, and when not to
work/                     journal and backlog
scripts/check.mjs         finds broken headers and missing agents
```

## The ideas behind it

- **The coordinator does not do the work.** It writes the brief, sends it, and checks the result.
- **The checker did not make the thing.** `qa` starts from the request, reports problems and does not fix them.
- **Nothing leaves without a yes.** Sending, publishing, buying and deleting wait for the owner. This is an instruction, not a lock: keep Claude Code's permission prompts on for anything that matters.
- **Few agents.** Each one costs tokens and loses some context. Add one when a kind of task keeps coming back.
- **Memory is a file.** Decisions and the journal stay readable, and you can correct them.

After a change, run:

```bash
node scripts/check.mjs
```

To watch the agents at work, try [claude-pixel-office](https://github.com/mustashar-dz/claude-pixel-office).

<div dir="rtl">

## بالعربية

مجلد جاهز يحوّل Claude Code إلى فريق صغير لشركة صغيرة: مطور ومصمم وكاتب ومدقق ومسؤول مالي، والجلسة الرئيسية تنسّق بينهم. لا يُرسل شيء ولا يُنشر إلا بموافقة صاحب الشركة. املأ الأسطر بين الأقواس في `CLAUDE.md`، ثم اطلب عملًا حقيقيًا. يمكنك ترجمة الملفات إلى العربية.

</div>

## License

MIT. Made by [Mustashar](https://mustashar.org), Algiers. This is an independent project, not an Anthropic product.
