![Skills Storefront: a manga-style sushi-style shop with a cat shopkeeper](assets/storefront.png)

# Teaching AI coding agents to ask better questions, make fewer assumptions, and build better things.

This is where I publish the [Claude Code](https://claude.com/claude-code) skills I make. A skill is a folder of written instructions that Claude Code follows for a particular kind of task.

| Skill | What it's for |
|---|---|
| [one-shot-loop](skills/one-shot-loop/SKILL.md) | Turning a rough idea into a working first version |
| [wrap-up](skills/wrap-up/SKILL.md) | Closing a session and starting the next one from a single prompt |
| [art-director](skills/art-director/SKILL.md) | Finding high-end websites and making something original from what they teach |
| [discount-house](skills/discount-house/SKILL.md) | Working out the terms of a private loan on [The Discount House](https://thediscount.house), without handing over your keys |
| [social-factory-loop](skills/social-factory-loop/SKILL.md) | Building a social media factory in small, reviewed rounds |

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

## wrap-up

**The problem:** a long session ends, and the next one knows nothing about it. You explain everything again, settled decisions get reopened, and unfinished work is forgotten.

**What the skill does:** it closes the session properly and writes the first message of the next one.

1. Looks through the session and the repo for loose ends, and runs the project's quick checks.
2. Shows one closing plan: what to merge, what to remember and what could come next.
3. Waits for a single yes, or for your changes.
4. Commits the work, merges it through a pull request and creates the next branch. If checks fail, the pull request stays open.
5. Gives you a prompt of about one screen, copied to your clipboard, to paste into a new session.

wrap-up can commit, push and merge your work, and save notes for next time. It shows you the full plan first and waits for your yes.

It works best in a project on GitHub with the [GitHub CLI](https://cli.github.com) installed. To install it for Claude Code, run this in a terminal:

```sh
npx skills add dario1209/skills-storefront --skill wrap-up -g -a claude-code
```

To start it, type `/wrap-up` when you're ready to stop.

## art-director

**The problem:** ask an AI for a beautiful website and you get the same one as everybody else.

**What the skill does:** it studies exceptional sites before it designs anything.

1. Asks what the site is for and how daring it should be.
2. Searches sites made with [Cargo](https://cargo.site), [Minimal Gallery](https://minimal.gallery/websites/) and other design galleries, and adds any links you give it.
3. Opens the best ones in a real browser to work out why they're good.
4. Builds the opening screen of three different directions, for you to compare live.
5. Turns the one you choose into a polished Next.js page, checked on desktop and phone.
6. Remembers what you liked, if you say yes.

It borrows principles, not pages: every direction combines several references and credits them. To start it, type `/art-director` followed by what you're making. The screenshot script needs [Playwright](https://playwright.dev).

## discount-house

**The problem:** [The Discount House](https://thediscount.house) (TDH) is a private credit protocol: borrow against tokens that are still vesting, or lend to someone who does. An offer has several terms to set, and an AI that guesses one of them could put you in the wrong loan.

**What the skill does:** it asks, writes your offer down, and explains how to sign it.

1. Interviews you, or an agent acting for you, one question at a time.
2. Keeps the terms in a small local program that only accepts values found in your own words.
3. Answers questions about TDH along the way, from written answers.
4. Reads the terms back, pointing out every default, and writes them to a bundle file once you agree.
5. Explains how to sign and submit, with MetaMask or another wallet, or through a local agent you trust.

It never holds your keys and cannot sign. What you type goes to the AI provider you run it with. TDH is an unaudited prototype on a test network, and submitting an offer isn't open to the public yet, so for now you finish with a draft.

To install it, you need [Node](https://nodejs.org) 20 or newer. Run the commands for your agent in a terminal.

**Claude Code**

```sh
git clone https://github.com/dario1209/skills-storefront.git
mkdir -p ~/.claude/skills
cp -R skills-storefront/skills/discount-house ~/.claude/skills/
```

Then open Claude Code and type `/discount-house`.

**Codex**

```sh
git clone https://github.com/dario1209/skills-storefront.git
mkdir -p ~/.agents/skills
cp -R skills-storefront/skills/discount-house ~/.agents/skills/
```

Then open Codex and type `$discount-house`.

In either one, you can also just say "help me borrow against my vesting tokens".

This skill used to be called `bundle-interview`. If you installed it under that name, delete that folder and install it again.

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

To copy a different skill, change the folder name in the last command.

The `npx skills` command for wrap-up uses the [skills.sh](https://skills.sh) installer, which reports installs anonymously. To turn that off, put `DISABLE_TELEMETRY=1` in front of the command, or copy the folder as shown here.

## Feedback

If a question felt wrong, missing or unnecessary, [open an issue](https://github.com/dario1209/skills-storefront/issues).

## License

[MIT](LICENSE). The banner lettering is [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One), used under the SIL Open Font License.
