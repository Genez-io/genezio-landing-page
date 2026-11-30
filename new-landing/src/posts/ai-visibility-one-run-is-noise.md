---
title: "Your AI Visibility Number Can Jump 37 Points While Nothing Changes"
metaTitle: "AI Visibility Is Noisy: Daily Numbers Jump 37 Points (32,977 Chats)"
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
preview: "We asked 96 buyer questions every day for two months on nine AI answer engines. A single answer gives the wrong picture 1 time in 8. A daily visibility number can move by 37 points while nothing real changes."
# meta data start
description: "A study of 32,977 AI conversations: how much brand visibility changes from one run to the next, how many answers you need before you can trust a number, and why a sliding window with confidence intervals beats a daily number."
meta_og_url: "https://genezio.com/research/ai-visibility-one-run-is-noise/"

meta_og_image: "https://genezio.com/images/ai-visibility-one-run-is-noise.webp"
# meta data end
customHeader: "White header"
customFooter: "White footer"
readTime: 9
url: /research/ai-visibility-one-run-is-noise/
---

![Same conversations, two different stories: the daily visibility number moves between 73% and 89%, the sliding window stays between 80% and 88%](/images/ai-visibility-one-run-is-noise.webp)

Ask ChatGPT the same buyer question two days in a row and you can get two different answers. On one day it names your brand. On the next day it does not. Nothing changed on your website, and nothing changed at your competitors. The model simply rolled the dice again.

That is a problem for every AI visibility dashboard that shows a daily number. **In our data, the daily visibility of one brand moved by up to 37 points from one day to the next, while the real rate stayed the same.** If you act on that number, you change your content because of noise.

We measured how large this noise is in 32,977 conversations, on nine answer engines, over two months. Here is what we found, what a confidence interval tells you, and how to read your AI visibility without being fooled.

## The short version

- **Two out of three results flicker.** For 67% of question-and-engine pairs, the brand is in some answers and not in others. Only 31% always mention the brand.
- **One answer is wrong 1 time in 8.** A single run gives the opposite of the engine's usual behavior in 13% of cases.
- **A daily number can jump 37 points overnight.** With the same conversations, a sliding window moves by 3 points at most.
- **You need about 15 to 20 answers per question before a number is reliable.** With 3 answers, the true rate can be anywhere from 25% to 92%.
- **Position is even less stable than presence.** When the brand is in two answers to the same question, it has the same position only half of the time.

## Why AI answers change from run to run

A search engine gives the same ten links to everybody who types the same query. An AI answer engine writes a new answer each time. It picks its words, its searches and its sources with some randomness. Two answers to the same question are like two samples from the same bag, not like two copies of the same page.

Real buyers also do not type the same words. One buyer asks "best running shoes for flat feet", another asks "which running shoe has good arch support for a beginner". Both have the same intent.

Genezio follows this. Each **scenario** is one buyer intent, for example "a beginner who looks for running shoes with good support". A customer persona asks it once per day on each answer engine, every time in its own words. Thus each day gives one new answer for each scenario and each engine. That is the same rate at which most AI visibility tools run their prompts.

The difference is not how many times we run a question. The difference is how we turn those answers into a number.

## Two out of three results flicker

For one global sportswear brand, we took 96 scenarios and every answer from October 1 to November 29, 2026. We grouped the answers by scenario and by engine, and kept the 715 pairs with at least 20 answers (49 answers per pair on average).

| How often the brand is in the answers | Share of scenario and engine pairs |
| --- | --- |
| Always | 31% |
| Never | 2% |
| Sometimes yes, sometimes no | 67% |
| Of which: between 20% and 80% of the answers (a coin flip) | 29% |

For two pairs out of three, the answer to "does ChatGPT mention us for this question?" is not yes or no. It is a rate, for example "in 7 answers out of 10".

**A single answer gives the minority result 13% of the time**, about 1 time in 8. For the pairs that flicker, it is 19%, about 1 time in 5. If you look at one answer and decide that you "lost" a question, you are wrong in one case out of eight.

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

We tested this on the real data. For each scenario and engine, we took a random sample of k answers, calculated the visibility from that sample, and compared it with the rate from all the answers of that pair.

| Answers you look at | 9 in 10 estimates are within | Estimates within ±10 points |
| --- | --- | --- |
| 1 | ±59 points | 57% |
| 3 | ±30 points | 64% |
| 5 | ±22 points | 69% |
| 10 | ±15 points | 82% |
| 15 | ±11 points | 89% |

With fewer than 10 answers, one estimate in ten is off by 15 points or more. At about 15 answers, nine estimates in ten are within ±11 points of the true rate.

## A daily number shows changes that are not there

Most dashboards compare this week with last week. We checked how often that comparison shows a large change when nothing changed. For each scenario and engine, we took two separate groups of answers from the same period and compared them.

With 5 answers in each group, the two groups differ by 20 points or more in **39% of cases**. The brand did not gain or lose anything. Only the sample changed.

The same happens for a full brand, across all its scenarios. With one answer per scenario per day, here is the biggest change from one day to the next:

| Answer engine | Daily number, range | Biggest daily jump | Sliding window, range | Biggest daily jump |
| --- | --- | --- | --- | --- |
| ChatGPT | 73–89% | 11.5 points | 80–88% | 1.2 points |
| Claude | 63–93% | 14.9 points | 79–91% | 2.1 points |
| Google AI Mode | 68–89% | 10.3 points | 73–83% | 2.2 points |
| Gemini | 62–86% | 16.3 points | 70–77% | 1.5 points |
| Perplexity | 55–86% | 26.4 points | 62–70% | 3.2 points |
| GPT-4.1 (API) | 44–85% | 37.4 points | 75–80% | 2.9 points |
| GPT-4o mini (API) | 49–84% | 30.5 points | 76–79% | 2.2 points |
| GPT-5.4 (API) | 44–82% | 34.6 points | 76–79% | 2.0 points |

![A daily number can jump 37 points overnight: biggest day-to-day change per answer engine, daily number against Genezio sliding window](/images/ai-visibility-one-run-is-noise-jumps.webp)

The models that we call through the API are as noisy as the consumer apps. The randomness comes from the model, not from the app around it.

## How the Genezio sliding window works

Genezio does not show the number of one day. For each scenario and each engine, it starts from the newest answer and adds older answers, one day at a time, until the 90% confidence interval is narrow enough (30 points wide or less). Then it averages the scenarios.

The window adapts to the question:

- If the brand is in every answer, the interval gets narrow fast. About 7 answers are enough.
- If the brand is in about half of the answers, the result is less certain. The window grows to about 28 answers.

In our data, the median window was 7 days, and 1 window in 10 was 24 days or longer. Compared with the number of one day, for the same scenario and engine:

| | Number of one day | Genezio sliding window |
| --- | --- | --- |
| Week-over-week change of 20 points or more | 19% of weeks | 6% of weeks |
| Distance from the two-month rate, median | 6.5 points | 3.2 points |
| Distance from the two-month rate, 9 cases in 10 | 59 points or less | 16 points or less |

## Noise goes up and down. A real change stays.

A window that ignores noise also reacts more slowly to real changes. You can see both in Perplexity.

![Perplexity visibility: the daily number moves around 60% until November 25, then stays at 83–86% for four days; the sliding window rises from 64% to 70%](/images/ai-visibility-one-run-is-noise-real-change.webp)

Until November 25, the daily number moved between 55% and 70% around a stable rate. The window stayed between 62% and 66%. On November 26, the daily number went to 86%, and it stayed between 83% and 86% for four days in a row. That is not the pattern of noise. Noise goes up and then comes back. This is probably a real change in Perplexity.

The window moved too, from 64% to 70% in four days, and it keeps moving while the new answers replace the old ones. That is the cost of a stable number: it needs a few days to confirm a change before it shows all of it.

## Position and competitors change too

Presence is the most stable part of an AI answer. The rest changes more:

- **Position.** When the brand is in two answers to the same question, it has the same position in only **51%** of the pairs.
- **First place.** The brand that is most often first for a question is first in only about **63%** of the answers.
- **Competitors.** Two answers to the same question share about **58%** of the brands that they name. An answer names a median of 3 brands.

A report that says "you dropped from #1 to #3 in ChatGPT yesterday" can describe one roll of the dice.

## What this means for your team

**Do not react to one answer.** A screenshot of one ChatGPT answer, good or bad, is one sample. One time in eight, it shows the opposite of what the engine usually does.

**Ask for the interval, not only the number.** "72% visibility" is incomplete. "72%, between 64% and 79%" tells you how much you can trust it. If two numbers have intervals that overlap a lot, you cannot say that one is higher.

**Read a scenario as a rate over weeks.** For one question on one engine, you need about 15 to 20 answers. With one answer per day, that is two to three weeks.

**Confirm a change before you act.** A real change stays for several days in a row and moves the window. Noise goes up and comes back. Before you rewrite a page, check that the change held for at least three or four days.

**Check the model before you check your content.** A change that starts on the same day for all your scenarios on one engine often comes from the engine, as on November 24 when [ChatGPT moved paid accounts to GPT-6.2](/research/gpt-6-2-chatgpt-searches-less/).

## For the data people

This section is for the analysts who want to check our work.

**Data.** 32,977 conversations from October 1 to November 29, 2026, for one global sportswear brand that Genezio tracks for its own research. 96 scenarios, each run once per day per engine by a configured customer persona, with a new wording on each run. Engines: ChatGPT, Claude, Gemini, Perplexity, Google AI Mode, Google AI Overviews, and GPT-4.1, GPT-4o mini and GPT-5.4 through the API. Grok and Copilot had too few answers (303 together), thus they are not in the tables. "Mentioned" means that the answer names the brand.

**Unit.** A pair is one scenario on one engine. We kept the 715 pairs with at least 20 answers. The "true rate" of a pair is its rate over all its answers in the two months.

**Sampling tests.** For the table of answers needed, we drew 200 random samples of k answers per pair, without replacement, and compared each sample rate with the rate of the pair. For the false changes, we drew two separate samples of k answers from the same pair, 200 times per pair.

**Sliding window.** For each day from October 15 (so that each window has history), we built the window of each pair from the newest answer backward, until the 90% Wilson interval was 30 points wide or less, as in the product. The brand number of an engine is the mean of its scenarios. For the brand tables, we kept only the days when at least 80 scenarios ran on that engine, because a mean over a different set of scenarios is not comparable.

**The Wilson interval** for x mentions in n answers, with z = 1.645 for 90% confidence:

center = (p + z²/2n) / (1 + z²/n), half-width = z · √(p(1−p)/n + z²/4n²) / (1 + z²/n), where p = x/n.

**Limits.** This is one brand with high visibility (about 65% to 85% per engine). A brand that is in fewer answers is usually closer to a coin flip, and we expect more noise for it. Each run has a new wording of the scenario, thus the noise that we measure includes the wording as well as the model. That is what real buyers do, but it is not the same as running one fixed prompt again. The change in Perplexity on November 26 is recent, and we will check in December whether it held.

## FAQ

### Why does my AI visibility change every day?

Because AI answer engines write a new answer each time. For the same question, a brand can be in one answer and not in the next one. In our data, 67% of question-and-engine pairs flicker like this. A daily number shows this randomness as if it were a change.

### How many prompts do I need to measure AI visibility?

For one question on one engine, about 15 to 20 answers. With 15 answers, nine estimates in ten are within ±11 points of the true rate. With 3 answers, one estimate in ten is off by 30 points or more.

### What is a confidence interval in AI visibility?

It is the range where the true visibility rate probably is. If your brand is in 7 of 10 answers, the true rate is between 44% and 87% at 90% confidence. More answers make the range narrower.

### Is ChatGPT more random than other AI engines?

No. ChatGPT, Claude and Google AI Mode had the smallest daily jumps in our data, about 10 to 15 points. Perplexity and the OpenAI models through the API had daily jumps of 26 to 37 points.

### How can I tell a real change from noise?

A real change stays. Noise goes up and comes back. Look for a change that holds for several days in a row and that also moves the sliding window. In our data, Perplexity went from about 60% to 83–86% for four days in a row, which is very unlikely to be noise.

## Measure your AI visibility with confidence intervals

Genezio runs your buyer scenarios every day as your customer personas, on ChatGPT, Claude, Gemini, Perplexity and Google, and shows each visibility number with its confidence interval. If you want to know which changes in your AI visibility are real, [book a demo or an audit with Genezio](https://genezio.com/contact-sales/).
