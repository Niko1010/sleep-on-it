# Sleep on It

**I slept. AI got better. Close enough to self-improvement.**

[中文](README.md) · [License](LICENSE) · [Contribute](CONTRIBUTING.md)

<p align="center"><img src="assets/nap.png" width="640" alt="A sleeping human next to a robot typing away"></p>

When a task can wait, the workaround you spend tonight writing might be obsolete before you use it. Save the failing input and the acceptance criteria. Set a date for **one** retry. Leave enough time to finish the old way.

Skip the experiment if someone is waiting for your output, or if practice or early feedback is the goal.

## Run locally

Open `index.html` in a modern browser. The interface and the synthetic test prompt are in Chinese. The calculator, local journal and strict JSON grader run locally. No model or API key is bundled. Copy the prompt into your chosen model and paste its raw answer back. Export the journal before clearing browser data.

For the CLI, use Node.js 18 or newer. There are no dependencies.

```sh
node nap.js decide lab/plan.json
node nap.js review lab/plan.json 140 10
node nap.js prompt
node nap.js check lab/pass.json
node --test
```

## The bet

For a fixed quality bar, let p be `chance / 100`. The expected minutes saved by waiting are

```text
p * (now - success) - (1 - p) * retry - cost
```

`now` includes today's best tools. `success` includes human verification. `retry` is the extra time lost before falling back on failure. `cost` is the cost of delay in equivalent minutes. Choose to wait only if the result is positive and `blocked` is false. The probability is an assumption, never a prediction. Count failed retries too.

A review compares time actually spent with an estimate. It cannot identify the counterfactual. To test this idea more rigorously, randomly split comparable tasks into do-now and retry-later groups, fix the quality bar in advance, and keep missed deadlines and failures in your results.

Counterexamples are welcome. No attendance streaks. Take the evening off.
