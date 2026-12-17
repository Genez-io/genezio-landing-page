---
title: "AI doesn't just mention your brand. It argues for or against it"
metaTitle: "Reasons to choose vs reasons to pass: how AI argues for or against your brand"
date: 2026-12-17
tags:
  - AI Visibility
  - Perceptions
  - Brand Narrative
  - AI Recommendations
author: Cristi Miloiu
linkedIn: https://www.linkedin.com/in/cristi-miloiu-3a174a267

thumbnail: /images/reasons-to-pass.webp
preview: Every claim an AI answer makes about your brand is a reason to choose you, a reason to pass on you, or background. Here is how to find the feature that loses you buyers, and the websites behind it.
# meta data start
description: Every claim an AI answer makes about your brand is a reason to choose you, a reason to pass on you, or background. Here is how to find the feature that loses you buyers, and the websites behind it.
meta_og_url: "https://genezio.com/blog/reasons-to-pass/"

meta_og_image: "https://genezio.com/images/reasons-to-pass.webp"
# meta data end
customHeader: "White header"
customFooter: "White footer"
readTime: 9
url: /reasons-to-pass/
---

When a shopper asks AI where to buy, the answer is not a list of mentions. It is an argument. Each claim in it does one of three jobs, which Genezio calls its [role](https://genezio.com/docs/core-concepts/perceptions/):

- **Reason to choose:** the answer uses the claim to sell you.
- **Reason to pass:** the answer uses the claim to send the shopper somewhere else.
- **Background:** the answer says it, and it decides nothing.

![An illustrative AI answer, built from real claims about Tesco, with each claim marked as background, reason to choose or reason to pass](/images/reasons-to-pass-answer.webp)

A sentiment score would call "orders under £50 pay a £5 charge" neutral. In the answer, it is the reason the shopper goes elsewhere. That is the difference between what AI *says* about you and what it *does* with it.

## The same fact can win or lose the sale

Here is what this looks like in the Genezio platform. Every claim AI makes about the brand becomes a [perception](https://genezio.com/docs/core-concepts/perceptions/), with a count and a bar that shows how the answers use it:

![Perception list in Genezio: each claim with its occurrences and the share used as reason to choose, reason to pass or background](/images/reasons-to-pass-platform-list.webp)

"Clubcard membership is free" shows up in 92 answers, and 79% of the time it decides nothing. "43 days average payment term to suppliers" is a strength: 71% of the time it is a reason to choose. But the bar has a red slice.

Open the perception and you see each conversation that used it:

![One perception, 45 conversations: 32 reasons to choose, 7 reasons to pass, 6 background](/images/reasons-to-pass-platform-roles.webp)

Same fact, same number, 45 conversations. In 32 it sells Tesco. In 7 it sends the buyer away. Open one of the 7 and start with who is asking. Genezio does not send a bare prompt. Each [conversation](https://genezio.com/docs/core-concepts/conversations/) runs as a [persona](https://genezio.com/docs/core-concepts/personas/), with a role, a [scenario](https://genezio.com/docs/core-concepts/scenarios/) and a memory that the engine sees:

![The persona behind the conversation: a vendor relationship manager with limited cash flow, a three-month launch, comparing Tesco and ALDI](/images/reasons-to-pass-platform-persona.webp)

This buyer is a vendor relationship manager. In their own words, "limited cash flow makes payment terms and planning especially important to me". Now read the answer with that in mind:

![The ChatGPT answer: a supplier with limited working capital compares 43 days with a competitor's 37 days](/images/reasons-to-pass-platform-conversation.webp)

For this persona, payment speed is the first thing that counts, and the first answer puts 43 days next to a competitor's 37. But the first answer still recommends Tesco. The loss comes later.

## The reason to pass works across turns

A real buyer does not ask one question. This supplier asked three, and Genezio ran all three as one conversation:

![Three turns of one conversation: the verdict moves from Tesco first to ALDI first](/images/reasons-to-pass-platform-turns.webp)

1. **Turn 1.** "How do Tesco and ALDI compare on payment terms, supply reliability, and support for market research investment for a new launch?" ChatGPT: "I would approach Tesco first."
2. **Turn 2.** "Which one is actually easier to get live in 3 months - Tesco or ALDI?" ChatGPT: "I would approach ALDI first."
3. **Turn 3.** "Which one is more likely to put the initial order volumes in writing?" ChatGPT: "I would negotiate with ALDI first", with Tesco "as an alternative for longer-term growth".

The 43 days was said once, in turn 1, and the answer still put Tesco first. Then the supplier asked about speed to shelf and about volumes in writing. Neither question repeats the 43 days, but the answers build on what was already said. By turn 3 ALDI is first, and Tesco is "an alternative for longer-term growth".

A single-prompt test sees turn 1 and reports a win. The buyer leaves after turn 3. That is why Genezio reads the role of each claim in the full conversation, not in one answer.

## Find the feature that loses you buyers

Group the claims by feature and count how often each one is a reason to pass. For Tesco, the UK's largest supermarket, one month of AI answers gives a clear picture:

![Share of claims used as a reason to pass, by feature: quality and fresh food 33%, stores 23%, customer service 23%, prices 21%, delivery 16%, Clubcard 7%, own-brand range 6%](/images/reasons-to-pass-features.webp)

| Feature | Reason to pass | Claims |
| --- | --- | --- |
| Quality & fresh food | 33% | 193 |
| Stores & convenience | 23% | 328 |
| Customer service | 23% | 322 |
| Prices | 21% | 875 |
| Delivery & online | 16% | 1,160 |
| Clubcard & offers | 7% | 2,367 |
| Own-brand range | 6% | 197 |

Clubcard is Tesco's best asset in AI: 2,367 claims, and only 1 in 15 works against it. Fresh food is the opposite. **One claim in three about quality and freshness is a reason to pass.**

That is not a visibility problem. Tesco is in the answers. It is a feature problem, and the AI names it in plain words: "rated 3 out of 5 for freshness", "8.8 days of shelf life on average".

Now do the same for each competitor. If your fresh food is a reason to pass in 33% of claims and a rival's is in 10%, AI is telling your buyers that your feature is weaker than theirs, on every comparison question, every day.

## Find where it comes from

Each claim links to the websites the answer [cited](https://genezio.com/docs/core-concepts/citations/). Split those sources by role and you see who writes your reasons to pass:

![Share of claims that are reasons to pass, by cited website: Trustpilot 76%, Reddit 34%, Mumsnet 32%, Facebook 27%, Tesco's own site 22%, Which? 20%, YouTube 15%, The Guardian 8%](/images/reasons-to-pass-sources.webp)

| Cited website | Reason to pass | Reasons to pass / claims for or against |
| --- | --- | --- |
| Trustpilot | 76% | 96 of 126 |
| Reddit | 34% | 62 of 185 |
| Mumsnet | 32% | 25 of 78 |
| Facebook | 27% | 82 of 306 |
| Tesco's own site | 22% | 85 of 392 |
| Which? | 20% | 115 of 563 |
| YouTube | 15% | 28 of 184 |
| The Guardian | 8% | 8 of 98 |

Three things stand out:

- **One review site does most of the damage.** When a claim cites Trustpilot and argues for or against Tesco, 3 times in 4 it argues against: "a 1.7 rating", "66% of reviews are one star".
- **The most cited source is mostly on your side.** Which? feeds more claims than any other website, and 4 in 5 of them help Tesco. But it is cited so often that its 115 reasons to pass are the largest single block, more than Trustpilot's 96.
- **Your own website works against you too.** 85 reasons to pass cite Tesco's own pages: the £5 charge under £50, the monthly price of the paid loyalty tier. True facts, stated without the context that would make them a reason to choose.

The platform shows the same thing for each perception. For the 43-day claim, four websites give all the citations. One page on trove.works has 39% of them, and three pages on fairpaymentcampaign.co.uk have 32% together, so those are the pages to check first:

![Citations for one perception: one page on trove.works has 11 of the 28 citations, 39% of the total](/images/reasons-to-pass-platform-citations.webp)

## The doubt is your opening

Across 125 brands and 697,112 claims in December, one pattern is clear:

![Share of hedged claims: 5.2% of reasons to choose, 26.7% of reasons to pass](/images/reasons-to-pass-doubt.webp)

| Role of the claim | Hedged |
| --- | --- |
| Reason to choose | 5.2% |
| Reason to pass | 26.7% |

AI states your strengths as facts. One reason to pass in four comes with "may", "reportedly" or "check before you buy". For Tesco, it is 28% of reasons to pass against 7% of reasons to choose.

A hedged reason to pass means the model found a signal it can't confirm, and used it anyway. Sometimes the signal is a missing page. When suppliers asked AI about working with Tesco, answers cited its own website and still passed: "notification reliability lacks a verified performance guarantee", "out-of-hours response times remain unverified". Tesco may do both well. Its site doesn't say so.

Those are the claims a clear, current source can change fastest.

## How to tune it

![How to turn a reason to pass around: review sites, survey scores, forums, your own website, hedged claims, then track the pass rate per feature](/images/reasons-to-pass-tune.webp)

Start from the website the reason to pass comes from. Each source has its own fix:

- **Review sites (Trustpilot):** ask happy customers for reviews and reply in public to the 1-star ones. The rating the AI quotes is a rating you can move.
- **Survey scores ("3 out of 5 for freshness"):** fix the issue, then publish the proof: shelf-life commitments, freshness guarantees, refund numbers.
- **Forums (Reddit, Mumsnet):** be in the threads where your category is discussed, and answer the complaint with the fix, not with marketing.
- **Your own website:** put each fee and limit next to the way around it: "£5 under £50, or free with the delivery pass".
- **Hedged claims:** find the page behind the claim and publish the clear answer on a page the engines already cite.

Then put the claim under watch. [Monitor perceptions](/blog/monitor-ai-brand-perceptions/) measures a different thing from the role. The role shows how an answer uses a claim. The monitor works like a fact check across answers: it shows how many answers agree with the claim and how many disagree. You write the claim, and Genezio checks it again each day:

![Monitor perceptions for "Tesco averages 43 days payment term to suppliers": 78 conversations agree, 72 disagree, with the websites behind each side](/images/reasons-to-pass-platform-monitor.webp)

For the 43-day claim, 97 of 1,257 conversations in one month address it. 78 agree with it and 72 disagree, and some do both in different answers. So AI does not have one stable number for Tesco's payment terms. The websites behind the answers are the same four as in the citations of the perception: fairpaymentcampaign.co.uk, trove.works, paymentcheck.co.uk and scoriff.co.uk. They are cited on both sides, so the website alone does not explain the disagreement. Open the pages in the monitor to see which figure each answer took.

Use the two metrics together. The role tells you which claims cost you buyers. The monitor tells you if your fix changed what the answers say, and it shows you early when a new source brings the old claim back.

_Methodology: claims extracted from answers in Genezio's monitored conversations. Tesco example: claims that name Tesco, November 17 – December 17, 2026, with each claim labelled as a reason to choose, a reason to pass or background, and grouped by feature with keyword rules. Genezio assigns the role from the full conversation. The website chart counts claims labelled as a reason to choose or a reason to pass, and shows eight well-known websites of the 16 with 20 or more such claims. 90% confidence intervals: fresh food 27% to 38%, Trustpilot 69% to 82%. Cross-brand figures: 697,112 claims from the 60,000 most recent conversations of December 1–17, 2026, across 125 brands. Hedged means the answer stated the claim as cautious or unverified. The screenshots come from the public Genezio demo account. The quoted claims are what the AI answers said, not facts that Genezio checked._

## FAQ

### What is a reason to pass in an AI answer?

It is a claim that the answer uses to send the buyer to a competitor. "Orders under £50 pay a £5 charge" is a fact. In an answer that recommends another supermarket because of it, it is a reason to pass.

### How is a reason to pass different from negative sentiment?

[Sentiment](https://genezio.com/docs/analysis/sentiment-analysis/) looks at the words. The role looks at what the claim does in the answer. A neutral fact can be a reason to pass, and a positive fact can be background that decides nothing. In our data, 28.2% of weaknesses are only background, and 11.2% of reasons to pass come from claims that are neither positive nor negative.

### Can the same claim be a reason to choose and a reason to pass?

Yes. "43 days average payment to suppliers" was a reason to choose in 32 conversations and a reason to pass in 7. The buyer decides which: for a supplier with limited cash flow, a competitor's 37 days wins.

### Why do multi-turn conversations matter here?

Because buyers ask follow-up questions, and the verdict moves. In the supplier conversation above, the first answer put Tesco first. By the third answer, ALDI was first. A single prompt sees only the first answer.

### Where do reasons to pass come from?

From the websites the answer cites. For Tesco, 3 in 4 claims that cite Trustpilot and argue for or against it are reasons to pass. Tesco's own website is the source of 85 reasons to pass, such as fees and paid tiers.

### How do I reduce my reasons to pass?

Find the feature with the highest pass rate, then find the websites behind those claims. Fix the issue, publish clear and current information on the pages that the engines cite, and track the pass rate per feature every week.

### How do I know if my fix worked?

Monitor the claim. [Monitor perceptions](/blog/monitor-ai-brand-perceptions/) checks a claim each day and shows how many answers agree and disagree with it over time, and which sources are behind each side. If a corrected claim comes back, you see it in weeks, not at the next quarterly review.

## See why AI recommends you, or sends buyers away

Genezio runs your buyer scenarios every day as your customer personas, across multiple turns, on ChatGPT, Google AI Mode, Perplexity and other answer engines. For each claim it shows if the answer used it to sell you or to send the buyer away, and which websites it came from. [Explore the live perceptions report](https://app.genezio.ai/brand-report/29/Tesco/perceptions?demo=account) from this article, or [book a demo with Genezio](https://genezio.com/contact-sales/). To learn how roles are scored, read the [perceptions documentation](https://genezio.com/docs/core-concepts/perceptions/).
