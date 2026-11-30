---
title: "Your AI Visibility Number Can Jump 29 Points Overnight. Most of It Is Noise."
metaTitle: "AI Visibility Is Noisy: Why You Need Confidence Intervals"
type: research
date: 2026-11-30
tags:
  - AI Research
  - AI Visibility
  - Confidence Intervals
  - ChatGPT
  - Perplexity
author: Cristi Miloiu
linkedIn: https://www.linkedin.com/in/cristi-miloiu-3a174a267

thumbnail: /images/ai-visibility-one-run-is-noise.webp
preview: "We asked 28 buyer questions every day for two months on ChatGPT, Google AI Mode and Perplexity. A single answer gives the wrong picture 1 time in 5. The daily visibility number jumps by up to 29 points. A number with a confidence interval moves by less than 5."
# meta data start
description: "A study of 5,035 AI conversations: how much brand visibility changes from one answer to the next, how many answers a reliable number needs, and why Genezio reports each visibility number with a confidence interval."
meta_og_url: "https://genezio.com/research/ai-visibility-one-run-is-noise/"

meta_og_image: "https://genezio.com/images/ai-visibility-one-run-is-noise.webp"
# meta data end
customHeader: "White header"
customFooter: "White footer"
readTime: 9
url: /research/ai-visibility-one-run-is-noise/
---

![Same conversations, two different stories: the daily visibility number of a UK bank in ChatGPT moves between 39% and 89%, the Genezio window with its 90% confidence interval rises steadily from 55% to 77%](/images/ai-visibility-one-run-is-noise.webp)

Ask ChatGPT the same buyer question two days in a row and you can get two different answers. On one day it names your brand. On the next day it does not. Nothing changed on your website, and nothing changed at your competitors. The model simply rolled the dice again.

That is a problem for every AI visibility dashboard that shows one number per day. **In our data, the daily visibility of one brand in ChatGPT moved between 39% and 89%, with jumps of up to 29 points from one day to the next.** If you act on that number, you change your content because of noise.

At Genezio, we do not report that number. We report a visibility rate **with its confidence interval**: the range where the true rate is. This study shows why, with 5,035 real conversations. You can open the same data in our [live brand report](https://app.genezio.ai/brand-report/49/Natwest?demo=account).

## The short version

- **Almost every result flickers.** For 93% of question-and-engine pairs, the brand is in some answers and not in others.
- **One answer is wrong 1 time in 5.** A single run gives the opposite of the engine's usual behavior in 22% of cases.
- **The daily number jumps by up to 29 points overnight.** With the same conversations, the Genezio number moves by less than 5 points.
- **You need 20 to 30 answers per question before a number is reliable.** With 3 answers, the true rate can be anywhere from 25% to 92%.
- **A number without a confidence interval is half of the information.** "70%" from 10 answers means "between 44% and 87%".

## Why AI answers change from run to run

A search engine gives the same ten links to everybody who types the same query. An AI answer engine writes a new answer each time. It picks its words, its searches and its sources with some randomness. Two answers to the same question are like two samples from the same bag, not like two copies of the same page.

Real buyers also do not type the same words. One buyer asks "best UK bank for a first business account", another asks "which bank should I use for my new company". Both have the same intent.

Genezio follows this. Each **scenario** is one buyer intent. A customer persona asks it once per day on each answer engine, every time in its own words. Thus each day gives one new answer for each scenario and each engine. That is the same rate at which most AI visibility tools run their prompts.

The difference is not how many times we ask. The difference is what we report.

## Almost every result flickers

We took a UK bank, the brand of our public live report, and 28 of its buyer scenarios. We read every answer from October 1 to November 29, 2026, on ChatGPT, Google AI Mode and Perplexity: one answer per scenario, per engine, per day, with no missing day. That gives 84 scenario-and-engine pairs, with 60 answers each.

| How often the brand is in the answers | Share of scenario and engine pairs |
| --- | --- |
| Always | 7% |
| Never | 0% |
| Sometimes yes, sometimes no | 93% |
| Of which: between 20% and 80% of the answers (a coin flip) | 46% |

For nine pairs out of ten, the answer to "does ChatGPT mention us for this question?" is not yes or no. It is a rate, for example "in 6 answers out of 10".

**A single answer gives the minority result 22% of the time**, about 1 time in 5. If you look at one answer and decide that you "won" or "lost" a question, you are wrong in one case out of five.

## What a confidence interval tells you

A visibility rate is an estimate. If the brand is in 7 of 10 answers, the rate you see is 70%. But the true rate, the rate you would see after thousands of answers, can be different. A **confidence interval** is the range where the true rate is, with a stated level of confidence.

At 90% confidence, the intervals look like this:

| What you saw | The true rate is probably between |
| --- | --- |
| 1 answer out of 1 | 27% and 100% |
| 7 answers out of 10 | 44% and 87% |
| 10 answers out of 10 | 79% and 100% |
| 35 answers out of 50 | 59% and 79% |

Thus "70% visibility" from 10 answers means "somewhere between 44% and 87%". The same 70% from 50 answers means "between 59% and 79%". The number is the same. The information is very different.

![How sure is 70% visibility: the 90% confidence interval narrows from 25–92% with 3 answers to 62–77% with 100 answers](/images/ai-visibility-one-run-is-noise-confidence.webp)

We use the **Wilson interval**. It is the standard interval for a rate, and it stays correct when the sample is small or when the rate is close to 0% or 100%, where the simpler textbook formula fails. For more about why this matters for marketing teams, read [Confidence intervals for CMOs](/confidence-intervals-for-cmos/).

## How many answers you need

We tested this on the real data. For each scenario and engine, we took a random sample of answers, calculated the visibility from that sample, and compared it with the rate from all 60 answers of that pair.

| Answers you look at | 9 in 10 estimates are within | Estimates within ±10 points |
| --- | --- | --- |
| 1 | ±63 points | 27% |
| 3 | ±37 points | 37% |
| 5 | ±28 points | 52% |
| 10 | ±18 points | 69% |
| 20 | ±12 points | 87% |
| 30 | ±8 points | 95% |

With 5 answers, only half of the estimates are within 10 points of the true rate. You need 20 to 30 answers for one question on one engine. With one answer per day, that is three to four weeks.

## A daily number shows changes that are not there

Most dashboards compare this week with last week. We checked how often that comparison shows a large change when nothing changed. For each scenario and engine, we took two separate groups of answers from the same two months and compared them.

With 5 answers in each group, the two groups differ by 20 points or more in **58% of cases**. The brand did not gain or lose anything. Only the sample changed.

The same happens for the full brand, across all its scenarios:

| Answer engine | Daily number, range | Biggest daily jump | Genezio number, range | Biggest daily jump |
| --- | --- | --- | --- | --- |
| ChatGPT | 39–89% | 28.6 points | 55–77% | 3.8 points |
| Google AI Mode | 39–71% | 25.0 points | 46–62% | 4.5 points |
| Perplexity | 46–89% | 28.6 points | 53–62% | 3.0 points |

![A daily number can jump 29 points overnight: biggest day-to-day change per answer engine, daily number against Genezio sliding window](/images/ai-visibility-one-run-is-noise-jumps.webp)

## How Genezio reports visibility

Genezio does not show the number of one day. For each scenario and each engine, it starts from the newest answer and adds older answers, one day at a time, until the 90% confidence interval is narrow enough (30 points wide or less). This is a **sliding window**: each day, the newest answer comes in. Then Genezio combines the scenarios into one number for the brand, and shows that number together with its confidence interval.

The window adapts to the question:

- If the brand is in every answer, the interval gets narrow fast. About 7 answers are enough.
- If the brand is in about half of the answers, the result is less certain. The window grows to about 28 answers.

In this study, the median window was 15 days. When the 28 scenarios are combined, the 90% confidence interval of the brand number is about 6 points wide, or ±3 points. That is the green band in the charts.

Compared with the number of one day, for the same scenario and engine:

| | Number of one day | Genezio window |
| --- | --- | --- |
| Week-over-week change of 20 points or more | 27% of weeks | 10% of weeks |
| Distance from the two-month rate, median | 20 points | 7 points |
| Distance from the two-month rate, 9 cases in 10 | 63 points or less | 20 points or less |

## The interval shows you which changes are real

Look again at the first chart. The grey line, the daily number, goes up and down by 20 points in a few days. From that line, you cannot say what happened to this bank in ChatGPT.

The green line tells a clear story. Visibility in ChatGPT went from about 57% in late October to about 77% at the end of November. The confidence bands of those two moments do not overlap, thus this is a real gain, not noise. In the same period, the bank lost ground in Google AI Mode, from about 61% in late October to 46%. A daily number hides both trends under its noise.

That is the practical rule: **if two confidence intervals do not overlap, the change is real. If they overlap a lot, you cannot say that anything changed.**

Perplexity shows the harder case.

![Perplexity visibility of the same bank: the daily number moves around 55% for six weeks, then goes to 79–89% for three days; the Genezio window rises from 55% to 62%](/images/ai-visibility-one-run-is-noise-real-change.webp)

For six weeks, the daily number moved between 46% and 75% around a stable rate of about 55%. From November 26 to 28, it was at 79%, 89% and 86%, three high days in a row, and then 68%. Noise usually goes up and comes back the next day. Three days in a row is a signal that something changed in Perplexity.

The window moved from 55% to 62% in those four days, and its band is now above the band of mid-November. A stable number needs a few days to confirm a change before it shows all of it. That is the cost, and we think that it is the right one: a late true signal is better than a fast false one.

## Position and competitors change too

Presence is the most stable part of an AI answer. The rest changes more:

- **Position.** When the brand is in two answers to the same question, it has the same position in only **27%** of the pairs.
- **First place.** The brand that is most often first for a question is first in about **66%** of the answers.
- **Competitors.** Two answers to the same question share about **60%** of the brands that they name. An answer names a median of 5 brands.

A report that says "you dropped from #1 to #3 in ChatGPT yesterday" can describe one roll of the dice.

## What this means for your team

**Do not react to one answer.** A screenshot of one ChatGPT answer, good or bad, is one sample. One time in five, it shows the opposite of what the engine usually does.

**Ask for the interval, not only the number.** "72% visibility" is incomplete. "72%, between 64% and 79%" tells you how much you can trust it. If your tool cannot give you the interval, it cannot tell you if a change is real.

**Compare intervals, not numbers.** You gained or lost visibility when the two intervals do not overlap. If they overlap a lot, wait for more answers.

**Read a scenario as a rate over weeks.** For one question on one engine, you need 20 to 30 answers. For the full brand, many scenarios together give a narrow interval much faster.

**Check the model before you check your content.** A change that starts on the same day for many scenarios on one engine often comes from the engine, as on November 24 when [ChatGPT moved paid accounts to GPT-6.2](/research/gpt-6-2-chatgpt-searches-less/).

## For the data people

This section is for the analysts who want to check our work.

**Data.** 5,035 conversations from October 1 to November 29, 2026, for NatWest, the brand of our public [live brand report](https://app.genezio.ai/brand-report/49/Natwest?demo=account). 28 scenarios, each run once per day on ChatGPT, Google AI Mode and Perplexity by a configured customer persona, with a new wording on each run. Each engine has answers on all 60 days. We left out the scenarios that name the bank in the question, because the answer to them always names it. We also left out Google AI Overviews, which does not show for every question. "Mentioned" means that the answer names the brand.

**Unit.** A pair is one scenario on one engine: 84 pairs, 60 answers each. The "true rate" of a pair is its rate over the 60 answers. The rates go from 2% to 100%, with a median of 62%.

**Sampling tests.** For the table of answers needed, we drew 200 random samples of k answers per pair, without replacement, and compared each sample rate with the rate of the pair. For the false changes, we drew two separate samples of k answers from the same pair, 200 times per pair.

**Sliding window.** For each day from October 15 (so that each window has history), we built the window of each pair from the newest answer backward, until the 90% Wilson interval was 30 points wide or less, as in the product. The brand number of an engine is the mean of its scenarios. Its confidence interval is the mean ± 1.645 standard errors, where the standard error combines the variance of each scenario window.

**The Wilson interval** for x mentions in n answers, with z = 1.645 for 90% confidence:

center = (p + z²/2n) / (1 + z²/n), half-width = z · √(p(1−p)/n + z²/4n²) / (1 + z²/n), where p = x/n.

**Limits.** This is one brand in one industry. On each run, the persona writes the scenario in new words, thus the noise that we measure includes the wording as well as the model. That is what real buyers do, but it is not the same as one fixed prompt that runs again. The change in Perplexity is three days old, and we will check in December whether it held.

## FAQ

### Why does my AI visibility change every day?

Because AI answer engines write a new answer each time. For the same question, a brand can be in one answer and not in the next one. In our data, 93% of question-and-engine pairs flicker like this. A daily number shows this randomness as if it were a change.

### How many prompts do I need to measure AI visibility?

For one question on one engine, 20 to 30 answers. With 20 answers, nine estimates in ten are within ±12 points of the true rate. With 3 answers, one estimate in ten is off by 37 points or more.

### What is a confidence interval in AI visibility?

It is the range where the true visibility rate probably is. If your brand is in 7 of 10 answers, the true rate is between 44% and 87% at 90% confidence. More answers make the range narrower.

### How does Genezio calculate AI visibility?

Genezio uses a sliding window of the newest answers for each scenario and each answer engine. The window grows until the 90% confidence interval is narrow enough. Genezio then combines the scenarios and shows the visibility number with its confidence interval.

### How can I tell a real change from noise?

Compare the confidence intervals. If the intervals of two periods do not overlap, the change is real. In our data, ChatGPT visibility went from about 57% to about 77% in one month with bands that do not overlap, while the daily number jumped by up to 29 points in both directions.

## See the confidence intervals on a live brand

Genezio runs your buyer scenarios every day as your customer personas, on ChatGPT, Google AI Mode, Perplexity and other answer engines, and shows each visibility number with its confidence interval. [Explore the live brand report](https://app.genezio.ai/brand-report/49/Natwest?demo=account) that this study uses, or [book a demo with Genezio](https://genezio.com/contact-sales/).
