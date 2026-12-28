# Sleep on It

**I slept. AI got better. Close enough to self-improvement.**

**[Try it online](https://niko1010.github.io/sleep-on-it/)** · [中文](README.md) · [License](LICENSE) · [Contribute](CONTRIBUTING.md)

<p align="center"><img src="assets/nap.png" width="640" alt="A sleeping human next to a robot typing away"></p>

> “Maybe I’ll just sleep until AI can pay my bills.”<br>
> “I can’t afford you yet,” says AI.<br>
> “Fine. Give me tonight off.”

## Three ways to wait

<p align="center"><img src="assets/rewrite.gif" width="560" alt="Animated chart in Chinese. The all-nighter group reaches 90% after a year. A new model comes out on day 365, their progress drops to zero, and both groups deliver on day 366."></p>
<p align="center"><sub>Reviewer 2 asks, “Why didn’t the all-nighter group use the new model?” The authors reply, “We did. It suggested a rewrite.”<br>A thought experiment with no data and no reviewers. The title and p = zzZ are a nod to <a href="https://github.com/seefun/sleep-is-all-you-need">Sleep Is All You Need</a>.</sub></p>

### One: sleep on it

You pulled three all-nighters teaching AI to do one thing.<br>
I slept through all three. Then the model got an update, and one prompt did the trick.

**Which of us was more productive?**

### Two: roll over

You spent two days polishing prompts, studying context windows, and tuning settings.<br>
I tried a different model. It worked.

**Sometimes you don’t need to sleep. You just need to roll over.**

### Three: oversleep

You decided to wait for the next model. Three months later, it could finally do the job.<br>
By then the client had hired someone else.

**A technical win and a financial loss.**

These are made-up examples. The question behind them is real. What’s worth doing tonight, and what can wait?

Waiting costs you deadlines and missed chances. **If someone’s waiting on you, or you won’t have time to recover from a failed attempt, finish the job first.**

## Try it tonight

**[Open it in your browser](https://niko1010.github.io/sleep-on-it/)**. No installation, account, or API key needed. The interface and sample prompt are in Chinese.

To use it offline, choose **Code → Download ZIP**, unzip the folder, and open [index.html](index.html).

There’s one question to answer. **When is it due?**

| You pick | It says |
| --- | --- |
| Tomorrow (明天就要) | No sleep for you. Get to work. |
| Within a month (一个月内) | Sleep for two weeks. If AI still can’t do it, do it yourself. |
| No rush (不急) | Sleep for three months. When a new model comes out, get up and try once. |

The date fills itself in. Click **记下这次实验** to save it and download a calendar entry. Two weeks and three months are rules of thumb, so don’t take them too seriously.

Did waiting cost you more time than it saved? [Tell us what went wrong](https://github.com/Niko1010/sleep-on-it/issues/new?template=experiment.md). A template will be waiting for you.

<details>
<summary>Where does my data go?</summary>

The page runs locally. It doesn’t call a model or upload your input. Your journal lives in this browser only. Some browsers limit storage for local files. Before switching devices, clearing browser data, or moving the files, open 实验记录 and choose 导出 Markdown to export your notes.

The page won’t send reminders. After saving an experiment, choose 下载日历 in your journal and import the file into your calendar. The calendar entry leaves out the task details.

If you have Python 3, you can also run this command in the project folder and open `http://127.0.0.1:8000` in your browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

</details>

## When sleeping on it costs you

Want real numbers? Click **我想细算** to enter your own estimates.

Say it’ll take you 120 minutes to sort through a batch of interview recordings. You check the deadline. There’s time to give AI another shot in a few days.

You reckon there’s a 75% chance you’ll only need 20 minutes to check the output and clean it up. If the attempt fails, you’ve spent 20 minutes and still have all 120 minutes of work ahead of you.

Either way, you’ll need 10 minutes just to remember where you left off.

| Outcome | Total cost in minutes | Compared with doing it now |
| --- | ---: | ---: |
| It works | 20 + 10 = 30 | Save 90 minutes |
| It fails | 20 + 120 + 10 = 150 | Lose 30 minutes |
| Weighted average | 60 | Save 60 minutes on average |

At those odds, you save 60 minutes on average, but you lose time about one try in four. You break even at 25%. On the slider, 26% is the first setting where waiting pays off.

That 75% is your guess. Nobody promised you a better model next week. If the retry flops, finish the job the old way.

## The sleep board: how long until AI could do it?

| Task | Status | Time asleep | Woken by |
| --- | --- | --- | --- |
| ARC-AGI, visual puzzles | Awake | 5 years, 1 month | o3 |
| MATH, competition problems | Awake | 3 years, 6 months | o1 |
| HumanEval, coding | Awake | 2 years, 10 months | GPT-4o |
| MMLU, general knowledge | Awake | 2 years, 6 months | GPT-4 |
| BIG-Bench-Hard | Awake | 1 year, 8 months | Claude 3.5 Sonnet |
| Our own meeting notes quiz | Not tested yet | — | — |

The first five come from [Killed by LLM](https://r0bk.github.io/killedbyllm/). The clock runs from a benchmark’s release until it stopped challenging the best models. Beating a test doesn’t mean AI can do your job.

## Reports from the field

These are stories from friends, shared anonymously and translated from Chinese. There was no control group. Everyone was asleep.

### Wait long enough and most problems go away

> **“Technically speaking, sleeping on it really does solve technical problems.”**
>
> “Most of the problems I ran into got solved by newer models 🥹”
>
> — A well-rested open-source developer

### Slept from 22 GB down to 3 GB

A vector database was eating a huge amount of memory. 6.3 astra fixed it, and **memory use dropped from 22 GB to 3 GB**. Before that, 6.1 tracked down the cause of high CPU use that nobody had been able to explain.

> “Both might have been solved because the models got better.”

**Verdict: probably a win for sleep.**

### Rolled over and tried another model

While writing a paper, a friend wanted GPT to turn processed spectra into sentences ready to use in the text. No amount of tweaking got there. Then came a switch to Gemini 3.0.

> “It made writing so smooth.”

**Verdict: a win, mostly for rolling over.**

### Slept and lost: this spot is open

That’s three wins and no losses, which is highly suspicious. We’d most like a story that breaks the theory. Maybe you waited two months, no update came, and you forgot half the project. [Prove us wrong](https://github.com/Niko1010/sleep-on-it/issues/new?template=experiment.md). No real names or company names needed.

## Give AI a pop quiz

The [sample meeting notes](lab/meeting.js) include a reassigned task, a cancellation, a pending approval, and a deadline in the new year. Open **模型复测** and click **试一份错答** to see how the local grader checks JSON format, item order, owners, and dates.

Click **复制完整题目** to copy the prompt into a fresh chat with any model. Paste its reply back exactly as written and click **检查回答**. You can also [contribute a question](CONTRIBUTING.md) with a clear answer.

## Thinking of a startup? Sleep on it first

Say you spend six months and a million yuan building an AI product. On launch day, the big model gets an update too. Your product is now one of its free features.

Three questions to ask before you start:

1. If models get ten times better tomorrow, is my product still worth paying for?
2. If models get 90% cheaper, do my customers still need me?
3. How much of my edge is just that models aren’t smart enough yet?

Better models can wipe out a technical lead. They can also make your product cheaper to run. They won’t bring you your own data, real-world access, customer relationships, or a way to reach buyers. Build those while you’re awake, because someone else may sign your users while you’re asleep.

This is a thought experiment, not investment advice.

**Some people sleep on it and save a night. Some people sleep on it and save a company.**

## References and other sleep labs

We’re not the only ones studying this. We have no ties to these projects, and we saw no sign that either manuscript has been peer reviewed.

| Project | What it studies | How |
| --- | --- | --- |
| [Sleep Is All You Need](https://github.com/seefun/sleep-is-all-you-need) | When to set the alarm | Mathematical proof |
| [Sleep Is All You Need?](https://www.alphaxiv.org/abs/2612.sleep-is-all-you-need) | Whether effort still pays. Judgment may still be worth learning | Review of existing studies and data |
| [Sleep is all you need: the option value of rest](https://www.alphaxiv.org/abs/2612.sleep-is-all-you-need-option-value) | How long to wait | Simulation, no human data |
| [Killed by LLM](https://r0bk.github.io/killedbyllm/) | Which benchmarks no longer challenge top models | Published scores |
| [SatBench](https://github.com/emollick/satbench) | How fast AI benchmarks fill up | Statistics on 173 benchmarks |
| [Can AI Do My Job](https://guglielmo.io/can-ai) | Whether AI can handle office tasks | Live tests with invented documents |
| [Try That LLM](https://trythatllm.com/) | Reruns your prompts when new models come out | Online tool |
| [model-bench-kit](https://github.com/danyuchn/model-bench-kit) | Turns your own work history into a test for new models | Local tool |

## How the math works

Keep the quality bar fixed. Let `p = chance / 100`. The expected time saved, in minutes, is

```text
p * (now - success) - (1 - p) * retry - cost
```

- `now` is your time with the best tools you already have.
- `success` includes checking and fixing the result.
- `retry` is the time you lose on a failed attempt before doing the job the old way.
- `cost` is the price of the delay, expressed in minutes.

Wait only if the result is positive and `blocked` is false. If the point is to practice or get early feedback, start now.

The journal compares what you spent with what you thought you’d spend. It can’t tell you what would have happened if you’d started sooner. For a fairer test, randomly split similar tasks into two groups. Do one group now and retry the other later. Set the same quality bar in advance and count every failure and missed deadline.

## Prefer the command line?

Use Node.js 18 or newer. There are no dependencies to install.

```sh
node nap.js demo
node nap.js decide lab/plan.json
node nap.js review lab/plan.json 140 10
node nap.js prompt
node nap.js check lab/pass.json
node --test
```

The hand-written samples `lab/pass.json` and `lab/fail.json` test the grader. Give the model only the output of `node nap.js prompt`.

To check a real answer, create a `private` folder, save the raw reply as `private/answer.json`, and run `node nap.js check private/answer.json`. To pipe in a reply, use `-` in place of the filename.

## Star history

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Niko1010/sleep-on-it/star-chart/stars-dark.svg">
    <img src="https://raw.githubusercontent.com/Niko1010/sleep-on-it/star-chart/stars-light.svg" width="640" alt="Line chart of GitHub stars over time">
  </picture>
</p>

The MIT license covers the code, text, and artwork. AI drew the cover.

**No streaks to keep up. Take the evening off.**
