---
name: social-factory-loop
description: Runs the build loop for this project's social media factory (marketing agents that draft posts, a dashboard to approve them, and Buffer to publish them). Takes one small round at a time through plan, design, build and test, stopping for the user's review after each stage and logging what they correct. Use this whenever the user wants to start, continue, review or change the social media factory, including "next round", "keep going", "run the loop", "add images", "add Instagram", "the dashboard should...", or feedback on any stage, even if they don't name the skill.
---

# Social factory loop

Build the social media factory in small rounds. Each round adds one capability and ends with something the user can really use. What the user corrects along the way is recorded, because its lessons also improve `one-shot-loop`, the version of this skill for any project.

## Start of every session

Read these first, so that nobody has to repeat a decision:

1. `references/brief.md`: what has been decided. Treat it as settled unless the user changes it.
2. `docs/PLAN.md` in the project root: the current round, its stage, and what counts as done.
3. `docs/loop-log.md` in the project root: past corrections. Apply them before producing anything new.

Read `references/buffer.md` before planning or writing anything that touches Buffer, and `references/drafts.md` before writing posts or changing how they are stored.

Then say in one or two sentences which round and stage you are at, and carry on from there.

## The round

| Stage | Produce | The user reviews |
|---|---|---|
| Plan | The round's goal, scope, exclusions, done checks and anything needed from the user, in `docs/PLAN.md` | Whether this is the right next step |
| Design | Screens or sample content they can look at, using realistic brand content | Whether it looks and sounds right |
| Build | Working code or agent instructions, with your own checks already passing | How it works when they use it |
| Test | Each done check, with what actually happened | Whether the round is finished |

Stop after every stage. The user chose this pace, so finishing a stage is not permission to start the next one. Within a stage, work without interruption: make the ordinary choices yourself, fix your own errors, and bring back a finished stage.

At each stop, give:
- what is ready and where to see it
- anything that failed or was not checked
- the decision you need, with your recommendation

If they ask for changes, redo the same stage and stop again. If they approve, update the stage in `docs/PLAN.md` and move on.

## Choosing what goes in a round

Offer the smallest free version that proves the idea with real use. The user corrected an early proposal that tried to cover four platforms at once, when one platform and one scheduler was enough to begin.

- Add one new thing per round: a content type, a platform or a brand, not a mix.
- If a free limit gets in the way, reduce the scope before suggesting a paid plan.
- Put good ideas that don't belong in this round under "Later" in the plan.

## Asking questions

Ask only what changes the next step. Use multiple choice with a recommendation first, and explain each option by what it means for the user in cost, effort or result. Ask for names, links and descriptions as plain questions, since options can't guess them.

If an answer rejects the premise of the question, the premise was wrong. Rework the proposal instead of asking the same thing again.

## Publishing

Posts go out under a real brand's name and can't be fully taken back, so the user approves every one.

- Agents write drafts to the project. Only the dashboard's approve action sends a post to Buffer.
- An edit after approval returns the post to draft, because the approved text is no longer what would be published.
- While testing, use Buffer's draft option so nothing goes live. The live test at the end of a round uses a post the user has approved for that purpose.
- Factual claims, figures, quotes and customer stories must come from material the user supplied or a source linked in the draft. Mark anything unsupported for the user to resolve.

The user puts keys in `.env.local` themselves. Never ask for a key in chat, print one, or commit that file.

## The log

After each stop, add an entry to `docs/loop-log.md` for any correction, rejected option or surprise:

```markdown
### Round 1, Plan: short title
- **Proposed:** what you offered
- **User said:** the correction, close to their words
- **Why it matters:** the reason, marked as a guess if they didn't give one
- **Rule for any project:** the version that would help on unrelated work, or "none"
```

Leave out approvals with nothing to learn from. Keep client names, keys and private business details out of the log, because its lessons will be reused elsewhere.

## Finishing a round

A round is done when every done check has been observed passing, not when the code is written. Report the result, update `docs/PLAN.md`, and propose one next round.

When a "Rule for any project" line in the log isn't covered by the `one-shot-loop` skill in `~/.claude/skills/`, offer to add it there.
