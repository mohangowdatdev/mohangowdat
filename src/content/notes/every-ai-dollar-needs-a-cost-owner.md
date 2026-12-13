---
title: "Every AI dollar needs a cost owner"
description: "AI spend that cannot be tied to a team and an outcome is the first line cut. How to give every DBU, credit, capacity unit and token an owner, and what to measure."
published: 2026-12-13
reviewed: 2026-12-13
cluster: "Cost control"
thesis: 6
summary: "Data and AI spend arrives as four meters, Databricks DBUs, Snowflake credits, Fabric capacity units and model tokens, on invoices grouped by platform. Budgets are defended by owner and outcome. Spend that nobody owns cannot be defended, so when budgets tighten it is cut first, whatever it was paying for. Give every meter an owner tag, show each owner their bill before you charge it to them, and measure each AI use case against one unit of outcome, such as cost per resolved query."
decision: "Before you approve the next AI budget line, require three things in writing: a named owner, an owner tag on every resource it will use, and one unit cost it will be measured on."
keyTakeaways:
  - "Invoices arrive by platform. Budgets are defended by owner and outcome. Attribution is the translation between the two, and in most estates nobody has done it."
  - "In the State of FinOps 2026, 98% of respondents manage AI spend, up from 31% in 2024. In a Gartner survey of data, analytics and AI leaders, only 44% of organisations had adopted financial guardrails or AI FinOps practices."
  - "AI spend behaves differently: it grows with use, agents multiply the model calls behind each question, and shared capacity hides who used it."
  - "Every platform already records what was used. What it cannot record is who owns it and what it is for. That takes an agreed tag, enforced everywhere."
  - "Show owners their bill before you charge it to them, then measure AI on a unit of outcome, not on tokens."
sources:
  - label: "State of FinOps 2026"
    publisher: "FinOps Foundation"
    date: "Feb 2026"
    url: "https://data.finops.org/"
  - label: "State of FinOps survey: AI value and skills top priorities as FinOps matures across technology value"
    publisher: "Linux Foundation"
    date: "Feb 2026"
    url: "https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1"
  - label: "FinOps teams gain clout as AI costs climb"
    publisher: "CIO Dive"
    date: "Feb 2026"
    url: "https://www.ciodive.com/trendline/finops/509/"
  - label: "Gartner identifies three pillars for deriving value from AI"
    publisher: "Gartner"
    date: "Mar 2026"
    url: "https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-identifies-three-pillars-for-deriving-value-from-ai"
  - label: "Gartner unveils top strategic predictions for 2027 and beyond"
    publisher: "Gartner"
    date: "Sep 2026"
    url: "https://www.gartner.com/en/newsroom/press-releases/2026-09-15-gartner-unveils-top-strategic-predictions-for-2027-and-beyond"
  - label: "Gartner: half of gen AI projects could exceed budget by 2028"
    publisher: "Campus Technology"
    date: "Jun 2026"
    url: "https://campustechnology.com/articles/2026/06/22/gartner-half-of-gen-ai-projects-could-exceed-budget-by-2028.aspx"
  - label: "Managing AI token costs from direct model provider APIs"
    publisher: "FinOps Foundation"
    date: "2026"
    url: "https://www.finops.org/insights/token-economics/"
  - label: "Introducing FOCUS 1.5"
    publisher: "FinOps Foundation"
    date: "Dec 2026"
    url: "https://www.finops.org/insights/introducing-focus-1-5/"
  - label: "Billable usage system table reference"
    publisher: "Databricks"
    date: "Dec 2026"
    url: "https://docs.databricks.com/aws/en/admin/system-tables/billing"
  - label: "Attributing cost"
    publisher: "Snowflake"
    date: "2026"
    url: "https://docs.snowflake.com/en/user-guide/cost-attributing"
  - label: "Microsoft Fabric concepts and licenses"
    publisher: "Microsoft Learn"
    date: "Nov 2026"
    url: "https://learn.microsoft.com/en-us/fabric/enterprise/licenses"
  - label: "What is the Microsoft Fabric Capacity Metrics app?"
    publisher: "Microsoft Learn"
    date: "Nov 2026"
    url: "https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app"
---

At the next budget review, someone will ask what the data and AI line bought. If the answer is four invoices and a total, the line will be cut. Not because the money was wasted, but because nobody in the room could defend it.

That is the whole argument. Spend that cannot be tied to a team and an outcome cannot be defended, and spend that cannot be defended is the first line to go when budgets tighten. Attribution is what turns AI from a cost into an investment: a figure with an owner, a purpose and a unit it is measured against.

## Why is unowned spend the first line cut?

Invoices arrive by platform. There is a Databricks bill in DBUs, a Snowflake bill in credits, an Azure charge for Fabric capacity and one or more model providers billing in tokens. A CFO does not defend platforms. A CFO defends outcomes: the forecast, the service desk, the month-end close.

Between the invoice and the outcome sits a translation, and in most estates nobody has made it. What is left is a budget line with a total and no owner. When the business is asked to find ten per cent, every owned line has someone arguing for it. The unowned line has nobody, so it goes, including the parts that were paying for something useful.

<div data-fig="same-bill"></div>

The bill in the figure is illustrative, but the pattern is the usual one. Scheduled jobs and named warehouses are easy to tag. All-purpose clusters, sandbox warehouses and experiments on a shared API key are where untagged spend collects, and they are also where new AI work usually starts.

The pressure to answer is already here. Many respondents to the State of FinOps 2026 report being asked to self-fund AI investments through efficiency gains ([Linux Foundation, Feb 2026](https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1)). You cannot fund anything from savings you cannot see, and you cannot see savings in a line that nobody owns.

## What are you actually paying for?

Four meters cover most data and AI estates. Each one records usage in its own way, and each one hides ownership in its own way.

- **Databricks DBUs.** Databricks records billable usage in a system table, `system.billing.usage`, with the custom tags on each usage record and the identity that ran the workload. Records are typically available within 12 hours ([Databricks, Dec 2026](https://docs.databricks.com/aws/en/admin/system-tables/billing)).
- **Snowflake credits.** Warehouses consume credits while they run. Snowflake's `QUERY_ATTRIBUTION_HISTORY` view gives the compute cost of each query, but not the warehouse's idle time ([Snowflake, 2026](https://docs.snowflake.com/en/user-guide/cost-attributing)). A warehouse kept warm between queries costs more than the sum of its queries, and someone has to own the difference.
- **Fabric capacity units.** Fabric is bought as capacity: an F64 provides 64 capacity units, and capacity bought through Azure is billed per second ([Microsoft Learn, Nov 2026](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)). Every workspace on that capacity draws from the same pool, so the invoice says nothing about who used it. The Capacity Metrics app breaks consumption down by workspace and item ([Microsoft Learn, Nov 2026](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app)).
- **Model tokens.** Providers bill per token, split into input and output and priced per model. The FinOps Foundation calls the token the billing unit, and then adds the point that matters: the business measures value in outcomes ([FinOps Foundation, 2026](https://www.finops.org/insights/token-economics/)).

Most finance teams understand the first three by now. The fourth behaves differently.

## Why does AI spend behave differently?

For three reasons.

**It grows with use.** A licence costs the same whether anyone opens it. Tokens cost more the more useful a feature becomes. Gartner expects inference to account for at least 70% of a model's lifetime costs, and predicts that through 2028 at least half of generative AI projects will overrun their budgeted costs because of poor architectural choices and a lack of operational know-how ([Campus Technology, Jun 2026](https://campustechnology.com/articles/2026/06/22/gartner-half-of-gen-ai-projects-could-exceed-budget-by-2028.aspx)).

**Agents multiply calls.** A chat answer is one model call. An agent plans, retrieves, calls tools, checks its work and sometimes tries again, and each step is another call that re-sends a growing context. To the person asking, the question looks the same. The bill does not. (Why agents need so many steps on poorly described data is the subject of [Agents don't fail on reasoning. They fail on context](/notes/agents-fail-on-context).)

<div data-fig="agent-multiplier"></div>

**Shared resources hide who used them.** A Fabric capacity, a shared Snowflake warehouse and one API key used by five teams each produce a single charge. Without a tag, a new agent pilot lands in the same line as the finance team's month-end refresh, and the pilot looks free until the capacity starts to throttle.

Tokens are also only part of the feature. The FinOps Foundation notes that in production retrieval and agent architectures, the surrounding infrastructure often accounts for 40 to 60% of total feature spend ([FinOps Foundation, 2026](https://www.finops.org/insights/token-economics/)). A token budget on its own understates what the feature costs to run.

## Is anyone managing this yet?

Yes, and the change has been fast. In the FinOps Foundation's State of FinOps 2026, 98% of respondents manage AI spend, up from 63% in 2025 and 31% in 2024. The survey covered 1,192 respondents representing more than $83 billion of annual cloud spend, and it names AI cost management as the single most desired skillset across organisations of every size ([FinOps Foundation, Feb 2026](https://data.finops.org/)). CIO Dive reports that 58% named it ([CIO Dive, Feb 2026](https://www.ciodive.com/trendline/finops/509/)).

Managing spend is not the same as controlling it. In a Gartner survey of 353 data, analytics and AI leaders, only 44% of organisations had adopted financial guardrails or AI FinOps practices ([Gartner, Mar 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-identifies-three-pillars-for-deriving-value-from-ai)). Gartner also predicts that by 2029, 60% of organisations deploying AI will set up a dedicated function to map AI's total cost to value or profit ([Gartner, Sep 2026](https://www.gartner.com/en/newsroom/press-releases/2026-09-15-gartner-unveils-top-strategic-predictions-for-2027-and-beyond)).

<div data-fig="finops-shift"></div>

A function that maps cost to value needs something to map. That something is attribution, and it is cheaper to build before the function exists than to reconstruct afterwards.

## How does a meter get an owner?

Every platform already records what was used and, mostly, who ran it. What no platform can record on its own is the business meaning: which team owns the work and which outcome it serves. That comes from tags you agree once and apply everywhere.

Think of it as a chain with five links: meter, tag, owner, use case, outcome. Break any one and the cost falls into the unallocated row.

<div data-fig="cost-chain"></div>

Three rules keep the chain intact.

1. **A small tag set, required when a resource is created.** Two or three keys are enough: cost owner, use case and environment. Snowflake recommends object tags to associate resources and users with departments or projects, and query tags when one application runs queries for users in several departments ([Snowflake, 2026](https://docs.snowflake.com/en/user-guide/cost-attributing)). Use each platform's own controls to make the tags mandatory, so a resource without them never starts.
2. **One owner for each shared resource, and a written rule for splitting it.** A Fabric capacity or a shared warehouse gets a named owner who answers for it, and a split rule agreed with finance, usually by measured usage share: workspace consumption from the Capacity Metrics app, or per-query cost from Snowflake.
3. **Every model call goes through something that records the use case.** One API key per use case, or a gateway that logs the use case and the requester on every call. The bills themselves are starting to help: FOCUS 1.5, the open billing specification ratified on 3 December 2026, adds model and token details for AI model billing and a Principal ID column that identifies the user or service account granted access ([FinOps Foundation, Dec 2026](https://www.finops.org/insights/introducing-focus-1-5/)).

None of this needs a new platform. It needs a decision about tags, an owner for the shared pieces and the discipline to refuse untagged resources.

## Showback or chargeback?

Showback first. Showback means each owner sees their bill every month and no money moves. Chargeback moves the cost into the owner's budget. Charging owners on a half-tagged estate starts arguments about the tags instead of decisions about the spend.

The order is the same everywhere, whatever the platform. Pick the step that describes your estate today.

<div data-fig="owner-ladder"></div>

Most estates sit on the first or second step. That is fine, as long as the untagged share is reported as a number every month and the number is falling.

## What should AI be measured against?

Not tokens. Tokens tell you what the provider charged. They do not tell you whether the feature was worth it. The FinOps Foundation suggests unit costs such as cost per query, cost per active user and cost per successful outcome, where only the runs whose output clears a quality bar count ([FinOps Foundation, 2026](https://www.finops.org/insights/token-economics/)).

Pick one unit per use case, owned by the person who owns the outcome:

- **Customer service assistant:** cost per resolved query, compared with the cost of a query resolved by a person.
- **Demand forecasting:** cost per forecast, read alongside forecast error.
- **Contract review:** cost per contract reviewed, compared with the hours it replaced.

A unit cost changes the conversation. A monthly total invites a cut. A cost per resolved query, set beside the cost of the alternative, invites a different question: should we scale this? The same unit also catches the failure a total hides: an agent whose cost per resolved query rises every month because it takes more steps to answer the same questions.

## How do savings fund the next phase?

Attribution usually pays for itself on the first pass, because it finds spend nobody wanted: clusters left running, warehouses sized for last year's peak, experiments on a shared key that ended months ago. That is the cheapest money an AI programme will ever get, and it is exactly the money organisations asked to self-fund AI need.

Ring-fence it. Agree with finance that a verified saving, measured on the owner's own bill, funds the next AI phase instead of disappearing into the general budget. Every owner then has a reason to look for waste, and the AI programme has a funding line that does not depend on the next budget round.

A platform change is a natural moment to do this. If you are deciding what to do with Synapse, every workload you retire rather than move is a saving you can point to ([Synapse to Fabric is a decision, not a lift-and-shift](/notes/synapse-to-fabric-is-a-decision)). Cost is also one of the six signals in the [readiness check](/readiness): an estate whose spend has no owner is not ready for AI, however good the data is.

## The decision

Before you approve the next AI budget line, require three things in writing: a named owner, an owner tag on every resource it will use, and one unit cost it will be measured on.

Then ask your data platform lead one question this week: what share of last month's data and AI spend carries an owner tag? If nobody knows, start there. The untagged share is the size of the line that will be cut first.
