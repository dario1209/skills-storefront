---
name: one-shot-loop
description: Takes any project from a rough idea to a working first version in one loop. Interviews the user with multiple choice questions on direction, style and design, writes a short brief, then builds, checks and shows the result, and improves it round by round while learning from corrections. Works for apps, sites, automations, agents, content, documents and skills. Use this whenever the user says "one-shot this", "one-shot loop", "run the loop", "interview me", "interview us", "ask me questions then build it", or wants to be walked through choices before something is made, and when they return to a project that has a docs/loop folder. If they want a full spec, a document set or a codebase audit instead, project-workshop fits better.
---

# One-shot loop

Interview first, then build a complete small version in one go, show it, and improve it in rounds. A good interview is what makes one shot possible: it settles the choices that would otherwise be guessed wrong and rebuilt.

```
Interview -> Brief -> Build and check -> Show -> Learn -> next round
```

## Start

Look for `docs/loop/` in the project.

- **It exists:** read `brief.md`, `plan.md` and `log.md`. Say in a sentence where things stand and carry on from there. Don't repeat the interview.
- **It doesn't:** look through the project folder and the conversation for anything already decided, then start the interview.

## 1. Name the deliverable

Before asking anything, say in one or two sentences what the user will have at the end, using their own words. If they asked for several things, list them in the order they asked for.

That list decides the order of work. An example, test case or first use of the deliverable is not the deliverable. If someone asks for a tool and mentions a project to try it on, make the tool first.

## 2. Interview

Read `references/interview.md` for the question bank and the rules for writing options.

Ask in up to three rounds, with no more than four questions in each:

1. **Direction:** who it's for, budget, what the first version does, how often to stop
2. **Style:** mood, colour, tone of voice, how much is on screen
3. **Design:** layout, main screen or structure, devices, content

Each round uses the answers from the one before. Skip any question the user has already answered or that wouldn't change what gets built, and stop as soon as you could build with confidence. A small project may need one round.

Use the multiple choice question tool if there is one. Otherwise, number the questions and letter the options so that the user can reply "1a, 2c".

When a choice depends on facts such as prices, limits or what a service supports, look them up on the official pages before offering it. Options built on guesses waste the user's decision.

## 3. Brief

Write `docs/loop/brief.md` and `docs/loop/plan.md` from the templates in `references/files.md`. Then show the user a short version: what gets built first, what comes later, what it costs, and anything you decided for them.

Wait for approval here unless they chose to be stopped only when blocked.

## 4. Build and check

Build the whole first version without stopping for ordinary choices. Make them, and mention the ones that matter when you show the result.

- **Smallest version that's really useful.** One platform, one user type, one main path, working from start to finish. Everything else goes under "Later".
- **Within the budget.** If a free limit gets in the way, reduce the scope before suggesting a paid plan.
- **Don't wait on what isn't blocking.** If an answer is missing, build the parts that don't need it and use clearly marked placeholders.
- **Check it the way the user will use it.** Run it, open it, click through it or read it as its audience would. Fix what you find before showing it.
- **Keep risky actions with the user.** Publishing, sending, paying and deleting need their approval each time, unless the brief says otherwise. Start in a test or draft mode where there is one.
- **Leave other work alone.** Stop only the processes you started, and change only this project's files.

The user puts passwords and keys in a private settings file themselves. Don't ask for them in chat.

## 5. Show

Open the result for the user, or put it in front of them, before describing it. People judge what they can see. Then say briefly:

- what works, and how you checked it
- what is unfinished or untested
- the one decision you need next, with your recommendation

## 6. Learn

When the user corrects you, rejects an option or is surprised, do three things before continuing:

1. Fix the thing itself.
2. Update the brief if a decision changed.
3. Add an entry to `docs/loop/log.md`, using the template in `references/files.md`.

If a correction shows that the direction was wrong, go back to the deliverable and rework the plan. Don't patch around it.

## Next round

Compare the result with the "Done when" list in the plan. A round is done when each item has been seen working. Then propose one next step from "Later" and repeat from step 4. Go back to the interview only for choices the new step raises.

When a lesson would help on unrelated projects, offer to add it to this skill. Describe the lesson without names or private details from the project it came from.
