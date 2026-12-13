---
title: "Don't roll out Copilot until your semantic model is fixed"
description: "Copilot answers from your Power BI semantic models. If a metric has three definitions, so do its answers. What to fix first, and how to gate the rollout."
published: 2026-12-13
reviewed: 2026-12-13
cluster: "Context layers"
thesis: 2
summary: "Copilot in Power BI and Fabric answers from your semantic models, and since 8 December 2026 the setting that lets people use it defaults to on. A model with three definitions of gross margin, cryptic field names and untested security gives fluent, confident and inconsistent answers to anyone who asks. Limit Copilot to approved models, fix the one behind the questions your leadership actually asks, approve it, then widen access one model at a time."
decision: "Before more people can ask Copilot about your numbers, limit it to approved semantic models, and approve the one behind your board pack only once it passes seven checks."
keyTakeaways:
  - "Copilot answers from your semantic model: its names, descriptions, relationships and measures. Instructions cannot fix what the model gets wrong."
  - "Since 8 December 2026 the tenant setting for Copilot in Power BI and Fabric defaults to on, so the rollout may have started without anyone deciding."
  - "Three live definitions of a metric means three possible answers, each delivered fluently and without a caveat, to everyone who asks."
  - "In dbt Labs' 2026 benchmark, modelling the data lifted accuracy for both approaches: 64.5% to 90.0% writing SQL, and 72.7% to 98.2% through a semantic layer."
  - "Gate the rollout one model at a time: restrict, fix, approve, test, then widen."
sources:
  - label: "Microsoft Copilot in Power BI and Fabric (preview)"
    publisher: "Microsoft Learn"
    date: "Dec 2026"
    url: "https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric"
  - label: "Optimize your semantic model for Copilot in Power BI"
    publisher: "Microsoft Learn"
    date: "Nov 2026"
    url: "https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-evaluate-data"
  - label: "Prepare your data for AI to improve Copilot results (preview)"
    publisher: "Microsoft Learn"
    date: "Nov 2026"
    url: "https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai"
  - label: "Semantic Layer vs. Text-to-SQL: 2026 benchmark update"
    publisher: "dbt Labs"
    date: "Apr 2026"
    url: "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026"
  - label: "A benchmark to understand the role of knowledge graphs on large language model's accuracy for question answering on enterprise SQL databases"
    publisher: "Sequeda, Allemang and Jacob (arXiv)"
    date: "Nov 2023"
    url: "https://arxiv.org/abs/2311.07509"
  - label: "Microsoft 365 Copilot rollouts slowed by data security, ROI concerns"
    publisher: "Computerworld"
    date: "Sep 2024"
    url: "https://www.computerworld.com/article/3542000/microsoft-365-copilot-rollouts-slowed-by-data-security-roi-concerns.html"
  - label: "Enterprise data and analytics survey finds 59% investing in semantic layers as critical AI infrastructure"
    publisher: "Futurum"
    date: "Mar 2026"
    url: "https://futurumgroup.com/press-release/enterprise-data-analytics-survey-finds-59-investing-in-semantic-layers-as-critical-ai-infrastructure/"
---

On 8 December 2026, the tenant setting that lets people use Microsoft Copilot in Power BI and Fabric changed its default from off to on. It needs no Fabric capacity and no Premium workspace, only a Copilot licence and access to the content ([Microsoft Learn, Dec 2026](https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric)). In many organisations, Copilot for analytics has already been rolled out. Nobody had to decide anything.

That turns the state of your semantic models into a question for this quarter, not next year. Copilot answers from them. Where they are clear, it is useful. Where they are ambiguous, so is Copilot, fluently and at scale.

## What does Copilot actually read?

When someone asks Copilot about a report, Microsoft says the answer is grounded in the report and its underlying semantic model ([Microsoft Learn, Dec 2026](https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric)). It reads what the model gives it: table and field names, descriptions, relationships and measures. It does not read the analyst's head, the spreadsheet that reconciles three margin figures, or the caveat someone repeats at every monthly review.

Microsoft's own guidance reads like a list of the things most production models skip. Use descriptive names, such as `Average Customer Rating` rather than `AvgRating`. Write descriptions that start with the business meaning, the unit and the important exclusions, because Copilot uses only the first 200 characters. Put business-critical calculations into the model as reviewed measures instead of leaving Copilot to improvise them ([Microsoft Learn, Nov 2026](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-evaluate-data)).

The same page is blunt about the limit: extra instructions cannot correct inaccurate relationships or inappropriate aggregations. You cannot prompt your way out of a broken model.

<div data-fig="model-reads"></div>

Microsoft has added tools for this, grouped as Prep data for AI: an AI data schema that narrows the fields Copilot considers, verified answers for common questions, and AI instructions that carry business context ([Microsoft Learn, Nov 2026](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai)). They help. They are also in preview, they need Q&A switched on for the model, and Microsoft says plainly that they cannot guarantee a specific output every time. They sit on top of a sound model. They do not replace one.

## Why does a weak model fail louder with Copilot?

Most estates have at least one metric with more than one live definition. Gross margin is the usual one. Finance nets off rebates, sales reports invoice margin before rebates, and operations uses actual production cost. Each lives in its own model, built for its own audience. (I set out that example in [What a semantic layer is, for people who sign budgets](/notes/what-a-semantic-layer-is).)

In the report era this was survivable. Each audience used its own report and knew its quirks. Copilot changes two things. It answers anyone who asks, and it answers in a confident sentence with no visible caveat. Ask for gross margin and you get whichever definition Copilot finds. Ask again from a different report, or in different words, and you may get another.

<div data-fig="three-answers"></div>

The second change is reach. A weak definition used to mislead the few people who used one report. Now it answers every licensed user who asks. Agents raise the stakes again, because they act on the answer; see [Agents don't fail on reasoning. They fail on context](/notes/agents-fail-on-context).

<div data-fig="blast"></div>

This is how trust gets lost. Nobody raises a ticket saying the semantic model holds three definitions of margin. They say Copilot gave the wrong number, stop using it, and the licence cost turns up at the next budget review with nothing to show for it.

Rollouts already stall on readiness. In a Gartner survey of 132 IT leaders, reported in September 2024, 60% had started Microsoft 365 Copilot pilots, but only 6% had finished them and were actively planning large-scale deployments. Around 64% said information governance and security risks had taken significant time and resources ([Computerworld, Sep 2024](https://www.computerworld.com/article/3542000/microsoft-365-copilot-rollouts-slowed-by-data-security-roi-concerns.html)). That was Copilot over documents and email. Copilot over your numbers depends on the same groundwork, and its audience is less forgiving: the people who sign off the accounts.

## What does the evidence say about fixing the model first?

The research on AI over enterprise data points one way. In 2023, Juan Sequeda, Dean Allemang and Bryon Jacob tested GPT-4 on business questions over an insurance company's SQL database. Asked straight against the database, it answered 16% correctly. When the same questions went through a knowledge graph that encoded what the data meant, accuracy rose to 54% ([Sequeda et al., Nov 2023](https://arxiv.org/abs/2311.07509)).

dbt Labs re-ran that benchmark in 2026 with current models ([dbt Labs, Apr 2026](https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026)). On the raw tables, Claude Sonnet 4.6 scored 64.5% writing its own SQL and 72.7% going through a semantic layer. After the team added three modelled tables, the scores rose to 90.0% and 98.2%. GPT-5.3 Codex reached 100% through the semantic layer. Better models narrowed the gap. Better modelling raised both approaches.

<div data-fig="evidence"></div>

Two caveats. dbt Labs sells a semantic layer, and its benchmark is 11 questions, each run 20 times. Still, its finding matches the 2023 study and Microsoft's own guidance. The most useful line in it is about failure. When a semantic layer cannot answer, it returns an error. When generated SQL goes wrong, it returns a plausible answer that is wrong. A finance director can work with an error. A plausible wrong number ends up in a board pack.

Budgets are moving the same way. Futurum found that nearly 59% of enterprises with $100 million or more in revenue are directing new budget to semantic layers ([Futurum, Mar 2026](https://futurumgroup.com/press-release/enterprise-data-analytics-survey-finds-59-investing-in-semantic-layers-as-critical-ai-infrastructure/)).

## What does "fixed" mean?

Not perfect, and not every model. Fixed means one model, the one behind the questions your leadership actually asks, meets a bar you can check. Seven checks cover it. Tick the ones that are true today.

<div data-fig="gate"></div>

Two of the checks do most of the work.

The first is ownership. Every metric in the board pack gets one written definition and a named business owner who decides when it changes. The other definitions do not disappear. They get new names, so "invoice margin" and "production margin" stop competing with "gross margin".

The second is a test set. Collect twenty to thirty real questions from the people who will ask them, and agree the right answer to each. Run them before approval and after every change to the model. It is the only way to know whether Copilot is right, rather than whether it sounds right.

Access deserves its own line. Row-level security that has only been tested by the model's author has not been tested. Sign in as a regional manager and ask Copilot for another region's figures before anyone else does.

## How do you gate the rollout without stalling it?

Microsoft provides the controls. Creators can mark a semantic model as Approved for Copilot, and admins can limit Copilot to approved items; during the preview, the new Copilot experience honours that limit too. Admins can also scope the Copilot setting to security groups, or hide individual semantic models from Copilot ([Microsoft Learn, Dec 2026](https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric)).

So the sequence is short:

1. **Restrict.** Limit Copilot to approved items and scope it to a pilot group. This can happen this week.
2. **Fix one model.** Take the one behind the board pack through the seven checks.
3. **Approve and test.** Mark it Approved for Copilot, run the test set, and open it to the people who own those numbers.
4. **Widen.** Add the next model and the next group, each through the same gate.

This does not delay Copilot by a year. It delays it by one model, and that is the difference between a rollout people trust and one they quietly abandon.

## The decision

Before more people can ask Copilot about your numbers, limit it to approved semantic models, and approve the one behind your board pack only once it passes the seven checks.

Ask your Power BI or Fabric admin one question this week: what is our Copilot tenant setting now, and which semantic models can it see? If the answer is "on, and all of them", you have already rolled out Copilot. The decision left is whether to fix the model before your users find its gaps for you.
