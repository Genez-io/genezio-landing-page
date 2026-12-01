---
title: "How Much of Your AI Visibility Number Is Noise?"
metaTitle: "How Much of Your AI Visibility Is Noise? A Study of 29,687 Answers"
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
preview: "With 28 prompts per day, a brand's visibility in ChatGPT moved between 39% and 89%, and 75% to 100% of that movement was sampling noise. Here is how to report an AI visibility number, and how to know when a change is real."
# meta data start
description: "A study of 29,687 AI answers on two brands: how much brand visibility changes from one answer to the next, how the noise depends on the number of answers, and how to report and compare visibility with confidence intervals."
meta_og_url: "https://genezio.com/research/ai-visibility-one-run-is-noise/"

meta_og_image: "https://genezio.com/images/ai-visibility-one-run-is-noise.webp"
# meta data end
customHeader: "White header"
customFooter: "White footer"
readTime: 11
url: /research/ai-visibility-one-run-is-noise/
---

![Same conversations, two different stories: the daily visibility number of a UK bank in ChatGPT moves between 39% and 89%, the Genezio window with its 90% confidence interval rises steadily from 55% to 77%](/images/ai-visibility-one-run-is-noise.webp)

You open your AI visibility dashboard on Monday. ChatGPT visibility is 75%. On Tuesday it is 61%. Did you lose something, or is that noise? Do you tell your manager? Do you change the content?

Most teams cannot answer, because the number comes with no measure of how sure it is. Statistics has the answer, and we checked it on real data. We took every answer that three AI answer engines gave to 28 buyer questions about one brand, each day for two months. **The daily visibility number in ChatGPT moved between 39% and 89%. Between 75% and 100% of its day-to-day movement was sampling noise.** Under that noise there was a real change, and the daily number could not show it.

This study gives you the size of the noise, the rule that connects it to the number of answers, and a way to report and compare visibility numbers that holds up. You can open the same data in our [live brand report](https://app.genezio.ai/brand-report/49/Natwest?demo=account).

## The short version

- **AI answers are samples.** For 93% of question-and-engine pairs, the brand is in some answers and not in others. A single answer disagrees with the usual result 1 time in 5.
- **The fewer answers, the more noise.** With 28 answers per day, the daily number moved by up to ±21 points on 9 days out of 10, and by 29 points on the worst day. With 87 answers per day, a second brand moved by up to ±9.
- **Most of the daily movement is noise.** Pure sampling noise explains 75% to 100% of it.
- **One question needs about 30 answers.** With 3 answers, the true rate can be anywhere from 25% to 92%.
- **Report the interval, and compare intervals.** A change is real when the confidence intervals of two periods do not overlap. That rule found a real 15-point gain that the daily number hid.

## Why AI answers change from run to run

A search engine gives the same ten links to everybody who types the same query. An AI answer engine writes a new answer each time. It picks its words, its searches and its sources with some randomness. Two answers to the same question are like two samples from the same bag, not like two copies of the same page.

Real buyers also do not type the same words. One buyer asks "best UK bank for a first business account", another asks "which bank should I use for my new company". Both have the same intent.

Our data follows this. Each **scenario** is one buyer intent. A customer persona asks it once per day on each answer engine, every time in its own words. Thus each day gives one new answer for each scenario and each engine.

## Almost every result flickers

The main brand is a UK bank, the brand of our public live report. We read every answer to 28 of its buyer scenarios from October 1 to November 29, 2026, on ChatGPT, Google AI Mode and Perplexity: one answer per scenario, per engine, per day, with no missing day. That gives 84 scenario-and-engine pairs, with 60 answers each.

To check that one brand does not decide the result, we ran the same tests on a second brand: a global sportswear brand, with 92 scenarios on six answer engines.

| How often the brand is in the answers | UK bank (84 pairs) | Sportswear brand (454 pairs) |
| --- | --- | --- |
| Always | 7% | 33% |
| Never | 0% | 1% |
| Sometimes yes, sometimes no | 93% | 66% |
| Of which: between 20% and 80% of the answers | 46% | 33% |
| A single answer disagrees with the usual result | 22% | 14% |

For most pairs, the answer to "does ChatGPT mention us for this question?" is not yes or no. It is a rate, for example "in 6 answers out of 10". If you look at one answer and decide that you "won" or "lost" a question, you are wrong 1 time in 5 for the bank and 1 time in 7 for the sportswear brand.

The sportswear brand is more stable because it is more dominant: it is in every answer for a third of its pairs. The closer your rate is to 50%, the more your answers flicker.

## The fewer answers, the more noise

This is the rule that matters most. A visibility number is an average of yes-or-no answers, and the noise of an average depends on how many answers go into it.

![Fewer answers, more noise: with 28 answers per day the daily number moves by ±18 to ±21 points, with 87 answers per day by ±6 to ±9 points](/images/ai-visibility-one-run-is-noise-sample-size.webp)

The bank has 28 scenarios, thus 28 answers per day on each engine. In 9 days out of 10, its daily number moved by up to 18 to 21 points from the day before. The sportswear brand has about 87 answers per day on each engine. Its daily number moved by up to 6 to 9 points. Three times more answers, less than half of the noise. Both values are what statistics predicts for pure noise.

We also compared the size of the daily changes with the size that pure noise predicts. For the bank, noise explains all of the daily movement in Google AI Mode, 79% in ChatGPT and 75% in Perplexity. The rest is real change, and you cannot see it in a daily number.

The same rule gives you the most useful table in this study. It shows the smallest change between two periods that is larger than noise, at 90% confidence:

| Answers in each period | Smallest change that is not noise |
| --- | --- |
| 28 | 22 points |
| 50 | 16 points |
| 100 | 12 points |
| 200 | 8 points |
| 400 | 6 points |
| 800 | 4 points |
| 1,600 | 3 points |

Count the answers behind your number, per answer engine and per period. If you compare two weeks with 200 answers each, a change of 5 points is noise. To see a change of 5 points, you need about 500 answers in each period. These values are for a rate near 50%, the worst case. They are a little smaller when the rate is near 0% or 100%.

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

## How many answers one question needs

For each scenario and engine, we drew random samples of its answers, calculated the visibility from each sample, and compared it with the rate from all the answers of that pair.

| Answers you look at | UK bank: 9 in 10 estimates are within | Sportswear brand: 9 in 10 estimates are within |
| --- | --- | --- |
| 1 | ±63 points | ±60 points |
| 3 | ±37 points | ±31 points |
| 5 | ±28 points | ±25 points |
| 10 | ±20 points | ±17 points |
| 30 | ±12 points | ±10 points |
| 50 | ±9 points | ±8 points |

To know the rate of one question on one engine within about 10 points, you need about 30 answers. With one answer per day, that is a month. A brand number is faster, because it puts many scenarios together.

## How Genezio reports visibility

Genezio does not report the number of one day. For each scenario and each engine, it starts from the newest answer and adds older answers, one day at a time, until the 90% confidence interval is 30 points wide or less. This is a **sliding window**: each day, the newest answer comes in. Then Genezio combines the scenarios into one number for the brand, and shows that number **with its confidence interval**.

The window adapts to the question:

- If the brand is in every answer, the interval gets narrow fast. About 7 answers are enough.
- If the brand is in about half of the answers, the result is less certain. The window grows to about 28 answers.

In this study, the median window was 15 days. For one scenario, the interval is up to 30 points wide. When the 28 scenarios of the bank are combined, the interval of the brand number is about 6 points wide, or ±3 points. That is the green band in the charts.

Going so far back in time is not ideal: the older the answers in the window, the later the number shows a change. The other option is to run more conversations per day. Two runs per day give the same number of answers in half the days.

Here is the change from one day to the next for the bank, with the same answers, reported in three ways:

| Answer engine | Daily number: typical, biggest | 7-day average: typical, biggest | Genezio window: typical, biggest |
| --- | --- | --- | --- |
| ChatGPT | 7.1, 28.6 points | 1.4, 4.6 points | 0.8, 3.8 points |
| Google AI Mode | 7.1, 25.0 points | 1.5, 2.8 points | 0.7, 4.5 points |
| Perplexity | 3.6, 28.6 points | 1.0, 5.1 points | 0.5, 3.0 points |

Any window is far more stable than one day, a plain 7-day average too. Stability is not what makes a number useful. An average gives you a number and nothing else. The interval tells you how sure the number is and, as the next section shows, which changes are real.

## The interval shows you which changes are real

Look again at the first chart. The grey line, the daily number, goes up and down by 20 points in a few days. From that line, you cannot say what happened to this bank in ChatGPT.

The green line tells a clear story. Visibility in ChatGPT went from about 57% in late October to 77% at the end of November. The confidence bands of those two moments do not overlap. We checked it in a second way: between the first 30 days and the last 30 days, ChatGPT visibility went up by 15 points (90% interval: 11 to 20), and 22 scenarios went up while 1 went down. In the same period, the bank lost 7 points in Google AI Mode (90% interval: 1 to 14).

That is the practical rule: **if the confidence intervals of two periods do not overlap, the change is real. If they overlap a lot, you cannot say that anything changed.** Use two periods that do not share answers, for example this month and the month before, not today and yesterday.

Perplexity shows the harder case.

![Perplexity visibility of the same bank: the daily number moves around 55% for six weeks, then goes to 79–89% for three days; the Genezio window rises from 55% to 62%](/images/ai-visibility-one-run-is-noise-real-change.webp)

For six weeks, the daily number moved between 46% and 75% around a stable rate of about 55%. From November 26 to 28, it was at 79%, 89% and 86%, three high days in a row, and then 68%. The window moved from 55% to 62%, and its band is now above the band of mid-November. This is a signal. It is not yet a confirmed change: it is four days old. A window needs days to confirm a change, and it shows a fast change late. That is its cost.

## How to report and decide

**Report four things, not one.** The rate, its interval, the number of answers and the period. Not "ChatGPT visibility is 77%", but "ChatGPT visibility is 77% (74% to 80%), from 28 scenarios over the last two weeks". A reader then knows what a 5-point change means.

**Before you call something a change, compare intervals.** If the intervals of the two periods do not overlap, report the change. If they overlap, report "no measurable change", which is also a result.

**Know the smallest change that you can see.** Count your answers per period and read the table above. If your number has 100 answers behind it, do not explain a 6-point change to your manager. It does not need an explanation.

**Do not react to one answer.** A screenshot of one ChatGPT answer, good or bad, is one sample.

**Read one scenario over weeks, and the brand over days.** One question on one engine needs about 30 answers. Many scenarios together give a narrow interval much faster.

**Expect false alarms when you look at many numbers.** With 90% intervals, about 1 comparison in 10 shows a change by chance. If you check 50 scenarios, some will look as if they changed. Look for changes that hold for a second period.

**Check the model before you check your content.** A change that starts on the same day for many scenarios on one engine often comes from the engine, as on November 24 when [ChatGPT moved paid accounts to GPT-6.2](/research/gpt-6-2-chatgpt-searches-less/).

## Position and competitors change too

Presence is the most stable part of an AI answer. The rest changes more. Position here is the place of the brand among the brands that the answer names.

| Between two answers to the same question | UK bank | Sportswear brand |
| --- | --- | --- |
| The brand has the same position (when it is in both) | 27% | 49% |
| Share of named brands that the two answers have in common | 60% | 58% |
| Brands named per answer (median) | 5 | 3 |

A report that says "you dropped from #1 to #3 in ChatGPT yesterday" can describe one roll of the dice.

## For the data people

This section is for the analysts who want to check our work.

**Data.** Main brand: NatWest, the brand of our public [live brand report](https://app.genezio.ai/brand-report/49/Natwest?demo=account). 5,035 conversations from October 1 to November 29, 2026: 28 scenarios, each run once per day on ChatGPT, Google AI Mode and Perplexity by a configured customer persona, with a new wording on each run. Each engine has answers on all 60 days. Second brand: a global sportswear brand, 24,652 conversations in the same period, 92 scenarios on ChatGPT, Claude, Gemini, Perplexity, Google AI Mode and Google AI Overviews. It has days with incomplete runs, thus we use it only for the tests that do not need a time series.

**What we left out.** Six scenarios that name the bank in the question, because the answer to them always names it. With them, 76% of the bank's pairs flicker and a single answer disagrees with the usual result 18% of the time. For the bank, we also left out Google AI Overviews, which does not show for every question.

**Mention detection.** "Mentioned" is the brand detection of the Genezio pipeline. As a check, we searched the raw text of every ChatGPT answer for the name of the bank. The plain text search gives a mention rate of 73.2% and the pipeline gives 73.8%, with a daily correlation of 0.93. The flicker is in the answers, not in the detection.

**Unit.** A pair is one scenario on one engine. The "usual result" of a pair is the result in most of its answers, and its rate is the rate over all its answers. The rates of the bank go from 2% to 100%, with a median of 62%.

**Independence.** Confidence intervals for a rate assume that the answers are independent. After we remove the local trend of each pair, the correlation between the answers of consecutive days is −0.05. Answers on consecutive days are independent for this purpose.

**Noise share.** For each engine, we compared the variance of the day-to-day change of the brand number with the variance that independent answers give, 2 · Σ p(1−p) / N², where p is the rate of each pair and N the number of scenarios. The ratio of observed to predicted is 0.99 for Google AI Mode, 1.26 for ChatGPT and 1.33 for Perplexity.

**Smallest change that is not noise.** z · √(2 · p(1−p) / n), with z = 1.645 and p = 0.5. This is an upper limit: when scenarios have different rates, the real noise is lower, as the measured values show.

**Sampling tests.** We drew 200 random samples of k answers per pair, with replacement, and compared each sample rate with the rate of the pair.

**Sliding window.** For each day from October 15 (so that each window has history), we built the window of each pair from the newest answer backward, until the 90% Wilson interval was 30 points wide or less, as in the product. The brand number of an engine is the mean of its scenarios. Its interval is the mean ± 1.645 standard errors, where the standard error combines the variance of each scenario window. The window interval of a pair holds the two-month rate of that pair on 86% of the days, and on 93% of the days for Perplexity before November 26, where the rate was stable.

**The Wilson interval** for x mentions in n answers, with z = 1.645 for 90% confidence:

center = (p + z²/2n) / (1 + z²/n), half-width = z · √(p(1−p)/n + z²/4n²) / (1 + z²/n), where p = x/n.

**The change between the two halves.** For each scenario, the rate of days 31 to 60 minus the rate of days 1 to 30. The interval comes from 5,000 bootstrap resamples of the scenarios.

**Limits.** Two brands in two industries. On each run, the persona writes the scenario in new words, thus the noise that we measure includes the wording as well as the model. That is what real buyers do, but it is not the same as one fixed prompt that runs again, which can have less noise. The interval measures sampling noise. It does not measure how well the scenarios represent your buyers, and it does not show how much the true rate moved inside the window. The change in Perplexity is four days old, and we will check in December whether it held.

## FAQ

### Why does my AI visibility change every day?

Because AI answer engines write a new answer each time. For the same question, a brand can be in one answer and not in the next one. In our data, 66% to 93% of question-and-engine pairs flicker like this. A daily number shows this randomness as if it were a change.

### How many prompts do I need to measure AI visibility?

It depends on the change that you want to see. With 100 answers per period, you can see a change of 12 points. With 400, a change of 6 points. With 1,600, a change of 3 points. For one question on one engine, you need about 30 answers to know the rate within about 10 points.

### What is a confidence interval in AI visibility?

It is the range where the true visibility rate probably is. If your brand is in 7 of 10 answers, the true rate is between 44% and 87% at 90% confidence. More answers make the range narrower.

### How should I report AI visibility to my manager?

Report the rate, its confidence interval, the number of answers and the period. For example: "ChatGPT visibility is 77% (74% to 80%), from 28 scenarios over the last two weeks". Report a change only when the intervals of the two periods do not overlap.

### How does Genezio calculate AI visibility?

Genezio uses a sliding window of the newest answers for each scenario and each answer engine. The window grows until the 90% confidence interval is narrow enough. Genezio then combines the scenarios and shows the visibility number with its confidence interval.

### How can I tell a real change from noise?

Compare the confidence intervals of two periods that do not share answers. If the intervals do not overlap, the change is real. In our data, ChatGPT visibility went up by 15 points in one month with intervals that do not overlap, while the daily number jumped by up to 29 points in both directions.

## See the confidence intervals on a live brand

Genezio runs your buyer scenarios every day as your customer personas, on ChatGPT, Google AI Mode, Perplexity and other answer engines, and shows each visibility number with its confidence interval. [Explore the live brand report](https://app.genezio.ai/brand-report/49/Natwest?demo=account) that this study uses, or [book a demo with Genezio](https://genezio.com/contact-sales/).
