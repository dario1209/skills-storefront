![Skills Storefront: a manga-style sushi-style shop with a cat shopkeeper](assets/storefront.png)

# Skills I'm building

This is where I publish the [Claude Code](https://claude.com/claude-code) skills I make. A skill is a folder of written instructions that Claude Code follows for a particular kind of task.

| Skill | What it's for | Status |
|---|---|---|
| [one-shot-loop](skills/one-shot-loop/SKILL.md) | Turning a rough idea into a working first version | New, not yet tried on a real project |
| [wrap-up](skills/wrap-up/SKILL.md) | Closing a session and starting the next one from a single prompt | New, not yet tried on a real project |
| [social-factory-loop](skills/social-factory-loop/SKILL.md) | Building a social media factory in small, reviewed rounds | Case study, in progress |

## one-shot-loop

**The problem:** you describe an idea in a sentence, the AI guesses the rest, and you spend the next hour undoing the guesses.

**What the skill does:** it asks first, then builds.

1. Says what you'll have at the end.
2. Interviews you with multiple choice questions on direction, style and design.
3. Writes a short brief.
4. Builds a small, complete first version and checks it.
5. Shows you the result.
6. Records your corrections and applies them in the next round.

It's meant for apps, sites, automations, agents, content, documents and other skills. To start it, type `/one-shot-loop` followed by your idea.

## social-factory-loop: a case study

**The project:** agents draft LinkedIn posts, a dashboard is where each one is approved, and Buffer publishes them.

**What it shows:** how a loop can be shaped around one project:

- A stop for review after planning, design, building and testing
- Nothing published without approval
- Factual claims in a post need a source or a confirmation
- Decisions and corrections kept in files, so a new session doesn't ask again

This skill depends on its project's code and notes, which aren't in this repo. Read it as an example to adapt rather than something to install.

## Try a skill

```sh
git clone https://github.com/dario1209/skills-storefront.git
mkdir -p ~/.claude/skills
cp -R skills-storefront/skills/one-shot-loop ~/.claude/skills/
```

Then open Claude Code in an empty folder and type `/one-shot-loop` with a one-sentence idea.

## Feedback

If a question felt wrong, missing or unnecessary, [open an issue](https://github.com/dario1209/skills-storefront/issues).

## Licence

[MIT](LICENSE). The banner lettering is [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One), used under the SIL Open Font License.
