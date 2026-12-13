---
title: "Your AI project didn't stall at the model. It stalled at the data."
description: "Most stalled AI projects fail on data, not the model. What AI-ready data means, how to spot a data stall, and what to decide before the next pilot."
published: 2026-12-01
reviewed: 2026-12-01
cluster: "AI-ready data"
thesis: 1
summary: "When an AI project stalls between pilot and production, the cause is rarely the model. It is usually data that nobody has defined, owned, tested or cleared for use. Gartner expects organisations to abandon 60% of AI projects not supported by AI-ready data through 2026, so fund the data work before the next model."
decision: "Before you approve another AI pilot, name the one use case you want in production next year and require written answers to five data questions for it."
keyTakeaways:
  - "Models are rented and replaceable. Data that is defined, owned and governed is the asset that takes time to build."
  - "Gartner expects organisations to abandon 60% of AI projects not supported by AI-ready data through 2026."
  - "AI-ready data is judged per use case: the same table can be ready for one question and unfit for another."
  - "Swapping the model rarely rescues a stalled project, because the same gaps in the data follow it."
  - "Fund data work inside the AI budget, tied to a named use case, not as a separate clean-up programme."
sources:
  - label: "Lack of AI-ready data puts AI projects at risk"
    publisher: "Gartner"
    date: "Feb 2025"
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk"
  - label: "Gartner predicts over 40% of agentic AI projects will be cancelled by end of 2027"
    publisher: "Gartner"
    date: "Jun 2025"
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
  - label: "AI infrastructure spending to represent 59% of total global AI spending in 2027"
    publisher: "Gartner"
    date: "Nov 2026"
    url: "https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027"
  - label: "Gartner expects most enterprises to abandon assistive AI for outcome-focused workflow by 2028"
    publisher: "Gartner"
    date: "Apr 2026"
    url: "https://www.gartner.com/en/newsroom/press-releases/2026-04-02-gartner-expects-most-enterprises-to-abandon-assistive-ai-for-outcome-focused-workflow-by-2028"
---

Most AI projects that stall do so in the same place: the step between a convincing demo and a system people rely on. The demo ran on a curated extract that someone cleaned by hand. Production has to run on the real estate, every day, under real permissions.

That gap is a data gap, not a model gap. The model is usually the most finished part of the project. What is missing is underneath it.

## Why do AI projects stall after the pilot?

Gartner expects organisations to abandon 60% of AI projects not supported by AI-ready data through 2026 ([Gartner, Feb 2025](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)). It also expects over 40% of agentic AI projects to be cancelled by the end of 2027, citing rising cost, unclear business value and weak risk controls ([Gartner, Jun 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). Why agents in particular stall on the data is the subject of [Agents don't fail on reasoning. They fail on context](/notes/agents-fail-on-context).

Look closely at those three reasons. Each traces back to the data more often than to the model.

- **Cost rises** when every answer needs a person to check it, because nobody trusts the inputs.
- **Value is unclear** when nobody agrees what the right answer is, because the underlying metric has three definitions.
- **Risk controls are weak** when nobody can say which data the system touched or who was allowed to see it.

None of those problems is solved by a better model. All of them are solved, slowly and unglamorously, in the data layer.

## Why does changing the model rarely help?

When a pilot disappoints, the first instinct is to try a bigger model, a different vendor or a better prompt. Sometimes that helps at the margin. Usually it moves the problem rather than fixing it.

A model can only work with what it is given. If "active customer" means one thing in the CRM and another in finance, the model will faithfully reproduce whichever one it finds. If a product hierarchy changed last quarter and the history was never restated, the model will compare things that are not comparable, and do it fluently.

Fluency is what makes this dangerous. A wrong number in a spreadsheet looks like a wrong number. A wrong answer in a confident, well-written sentence travels much further before anyone questions it.

Models are also the part of the stack you can rent and replace. Spending reflects that: Gartner forecasts that infrastructure will make up 59% of worldwide AI spending in 2027 ([Gartner, Nov 2026](https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027)). Your competitors can rent the same models you can. What they cannot rent is your data, defined and governed well enough for a machine to use without a person translating it. That is where the advantage sits, and where most AI budgets are thinnest.

## What does AI-ready data actually mean?

AI-ready is not a property of a platform. It is a property of data relative to a specific use case. The same sales table can be ready for a monthly revenue summary and unfit for an agent that approves discounts.

For a given use case, I call data AI-ready when you can answer yes to five questions:

1. **Is it defined?** Every field and metric the use case depends on has one written definition that the business has agreed, not three versions living in different reports.
2. **Is it owned?** A named person in the business is accountable for each definition and for getting the data fixed when it is wrong.
3. **Is it tested?** Quality checks run automatically on every load, and a failure stops bad data reaching the user instead of being discovered in a meeting.
4. **Is it traceable?** You can show where any answer came from: which source, which transformation, which version of the logic.
5. **Is it permitted?** Access rules are enforced in the data layer, so an AI system sees only what the person asking is allowed to see.

None of this is new. Data teams have argued for it for years, often without success, because the cost of skipping it was tolerable. What has changed is the consequence.

A dashboard with a flawed definition misleads the people who read that dashboard, and many of them know its quirks. An assistant with a flawed definition misleads everyone who asks it a question. An agent may act on the answer before anyone checks.

## What does a data stall look like from the budget side?

You do not need to read code to recognise a project that has stalled at the data. The signs show up in status reports and steering meetings.

- **The pilot worked; the rollout keeps slipping.** The demo used a hand-prepared dataset. Production needs pipelines and tests that do not exist yet.
- **Accuracy is described as "mostly right".** Nobody can say what right means, because the metric underneath has no single definition.
- **The team spends its time reconciling.** Engineers are comparing numbers between systems instead of building the product.
- **Security review is stuck.** Nobody can show which data the system can reach, or prove that permissions carry through to the answers.
- **The proposed fix is always a bigger model.** That is the one change that does not require anyone in the business to make a decision.

If two or more of these sound familiar, more spend on the model is unlikely to move the date.

## What should the AI budget pay for instead?

Treat data work as part of the AI project, not as a separate clean-up programme waiting for its own approval. Clean-up programmes without a use case attached tend to lose funding, because nobody can point to what they deliver. Data work tied to a named use case has a deadline and a customer. Give its running cost an owner from the first day too; see [Every AI dollar needs a cost owner](/notes/every-ai-dollar-needs-a-cost-owner).

In my own work on an Azure medallion lakehouse for a FTSE-listed group, the shape is consistent. Raw data lands in a bronze layer, is cleaned and conformed in silver, and is shaped into business-ready tables in gold, all on Delta tables, with Data Factory and Databricks moving and transforming it and Power BI on top. The pipelines are driven by metadata, so adding a source is a configuration change rather than new code.

None of that is AI. All of it is what an AI system needs underneath: a predictable place where trusted data lives, built so a small team can keep it running.

Before money goes to the next model or tool, the budget should cover four things for the chosen use case:

- **Definitions:** the terms and metrics the use case depends on, written down, agreed and owned.
- **Tests:** freshness, completeness and the business rules that matter, running automatically on the data that feeds it.
- **Lineage and access:** a record of where answers come from, and enforcement of who can see what.
- **A measure of right:** a set of questions with agreed correct answers, so accuracy is measured rather than felt.

Take an illustrative example. A distributor wants an assistant that answers "which customers are at risk of leaving?". The pilot impresses the board. Then the rollout stalls, because sales defines a lost customer as one with no order in 90 days, finance as a closed account, and customer service as a cancellation request.

No model can resolve that disagreement. Only the business can. The fastest route to production is a meeting to agree one definition and name its owner, followed by a few weeks of making the data match it. The model was never the bottleneck.

## Where is this heading?

The pressure on this gap will grow, not ease. Gartner expects that by 2028 more than half of enterprises will stop paying for assistive AI in favour of platforms that commit to workflow results, and argues that in this execution era, control of enterprise context becomes a source of economic power ([Gartner, Apr 2026](https://www.gartner.com/en/newsroom/press-releases/2026-04-02-gartner-expects-most-enterprises-to-abandon-assistive-ai-for-outcome-focused-workflow-by-2028)).

Read that from the budget side. Copilots that draft and summarise can tolerate some ambiguity, because a person reads the output before it matters. Systems that execute workflows cannot. When AI moves from suggesting to doing, the quality of the data and the clarity of its definitions stop being a technical detail. They become the limit on what you can safely automate.

The organisations that do well here will not be the ones with the newest model. They will be the ones that decided, early and in writing, what their data means.

## The decision

Before you approve another AI pilot, name the one use case you want in production next year and require written answers to five data questions for it.

The questions are the five above: is the data this use case needs defined, owned, tested, traceable and permitted? Ask the team to answer each in writing, with names and evidence, within two weeks. Where the answer is no, the gap goes into the project plan and the budget ahead of any model work.

If the answers are all yes, approve the pilot with confidence. If most are no, you have found out why the last one stalled, and you have found out for the cost of a fortnight rather than another quarter.
