---
title: "What a semantic layer is, for people who sign budgets"
description: "A semantic layer gives every metric one written definition, an owner and access rules. Why Copilot and AI agents make it a budget question now."
published: 2026-12-05
reviewed: 2026-12-05
cluster: "Context layers"
summary: "A semantic layer is where an organisation writes down, once, what its numbers mean: each metric with one definition, an owner and a version, the entities it describes, who may see it and where it came from. AI assistants and agents read from it, so weak definitions that used to hide in individual reports now surface in front of everyone at once."
decision: "Before any AI assistant answers questions about the metrics in your monthly board pack, give each one a named business owner and one signed-off written definition."
keyTakeaways:
  - "A semantic layer is the agreed dictionary for your numbers, written so software can use it."
  - "Every organisation already has one. The question is whether it is written down and consistent, or scattered and quietly contradictory."
  - "Each metric needs one definition, a business owner and a version; each entity needs one meaning everywhere."
  - "Copilot and AI agents read your definitions directly, so a weak one is now visible to everyone at once."
  - "Futurum found nearly 59% of enterprises with $100 million or more in revenue are directing new budget to semantic layers."
sources:
  - label: "Enterprise data and analytics survey finds 59% investing in semantic layers as critical AI infrastructure"
    publisher: "Futurum"
    date: "Mar 2026"
    url: "https://futurumgroup.com/press-release/enterprise-data-analytics-survey-finds-59-investing-in-semantic-layers-as-critical-ai-infrastructure/"
  - label: "FabCon and SQLCon 2026 in Barcelona: building the data foundation for Microsoft Copilot and agents"
    publisher: "Microsoft"
    date: "Sep 2026"
    url: "https://azure.microsoft.com/blog/fabcon-and-sqlcon-2026-in-barcelona-building-the-data-foundation-for-microsoft-copilot-and-agents/"
  - label: "Gartner predicts over 40% of agentic AI projects will be cancelled by end of 2027"
    publisher: "Gartner"
    date: "Jun 2025"
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
  - label: "Gartner expects most enterprises to abandon assistive AI for outcome-focused workflow by 2028"
    publisher: "Gartner"
    date: "Apr 2026"
    url: "https://www.gartner.com/en/newsroom/press-releases/2026-04-02-gartner-expects-most-enterprises-to-abandon-assistive-ai-for-outcome-focused-workflow-by-2028"
---

A semantic layer is the agreed dictionary for your numbers, written in a form software can use. It decides what "revenue", "margin" or "active customer" means every time anyone, or anything, asks. If you sign the budget for data or AI, it is the part of the stack most worth understanding, because it is where business decisions about meaning either get made or get avoided.

## What is a semantic layer, in plain terms?

It sits between the raw data and everything that asks questions of it: reports, spreadsheets, Copilot, AI agents. When someone asks for gross margin, the semantic layer is what decides which calculation they get, from which data, and whether they are allowed to see it.

Most organisations already have one, just not in one place. It is spread across Power BI models, spreadsheet formulas, database views and the heads of a few long-serving analysts. So the question for a budget holder is not whether to have a semantic layer. It is whether to have one that is written down, owned and consistent, or several that quietly disagree.

In Microsoft estates, the Power BI semantic model is the most common form. Other platforms have their own equivalents. The idea is the same whichever tool you use.

It helps to be clear about what a semantic layer is not. It is not another copy of your data, and it is not a new database. It does not replace the data warehouse or lakehouse underneath it. It is a thin, deliberate layer of meaning on top: the place where the calculation for each metric lives once, instead of being rebuilt in every report that needs it.

## What goes into a semantic layer?

Four things, each of which should exist in writing.

### One definition per metric, with an owner and a version

Every metric has a single written definition: what it includes, what it excludes and how it is calculated. Each has a named owner in the business, not in IT, who decides when it changes. Each change gets a version number, so last year's board pack can be reproduced with last year's logic.

The owner matters more than the tooling. A definition with no owner drifts, because every analyst who touches it makes a small, reasonable adjustment.

### Conformed entities

Metrics describe things: customers, products, sites, suppliers. "Conformed" means each of those things is defined once and used the same way everywhere.

If "customer" in the sales system includes prospects and in finance it does not, every metric about customers will disagree depending on which version it uses. No amount of care in the metric definitions fixes a disagreement about what is being counted.

### Access rules

Who is allowed to see what, enforced in the layer itself. A regional manager sees their region. Salary detail is restricted to the people who need it.

When the rules live in the semantic layer rather than in individual reports, every tool that reads from it inherits them, including AI assistants. When they live only in the reports, a new tool that bypasses the reports bypasses the rules.

### Lineage

A record of where each number comes from: the source systems, the transformations applied and the version of the definition used. When a figure is challenged in a meeting, lineage turns an argument into a lookup.

## Why do three definitions of gross margin matter?

Take an illustrative example. A manufacturer reports gross margin in three places.

- **Finance** calculates it from revenue net of returns and rebates, minus standard cost of goods sold including inbound freight. This is the figure in the statutory accounts.
- **Sales** calculates it from invoiced value minus product cost, before rebates, because rebates are settled annually and sales teams are measured monthly.
- **Operations** uses actual production cost including variances, because that is what the plant controls.

Each definition is reasonable for its purpose. The three figures differ by a few points. Each team trusts its own and treats the others with suspicion, and the monthly review opens with a reconciliation instead of a decision.

A semantic layer does not settle this by decree. It forces the conversation the organisation has been avoiding: which of these is "gross margin", and what are the other two called? Perhaps finance's version keeps the name, the sales version becomes "invoice margin" and the operations version becomes "production margin". Each gets an owner and a written definition. The argument happens once, not every month.

That is the real product of a semantic layer. The software stores the decision; the business has to make it.

## Why do Copilot and AI agents make this urgent?

Inconsistent definitions are an old problem. What has changed is who sees them.

When definitions lived in separate reports, a weak one misled the people who used that report, and they often knew its quirks. An AI assistant answers anyone who asks, in fluent sentences, with no visible caveats. Ask it for gross margin and it returns whichever definition it finds. Ask in a different context and it may find another.

A weakness that used to stay inside one team is now visible to everyone at once. It looks as though the AI is unreliable. In fact the AI is accurately reporting that the business has not decided what its numbers mean.

This is the direction Microsoft has chosen for its customers. It is bringing business context from Fabric into Microsoft Copilot, and says that business definitions and key metrics captured in Power BI semantic models can now directly inform decisions and actions in Copilot ([Microsoft, Sep 2026](https://azure.microsoft.com/blog/fabcon-and-sqlcon-2026-in-barcelona-building-the-data-foundation-for-microsoft-copilot-and-agents/)). For organisations on Power BI, the semantic models already in production become the basis for AI answers, whether or not they were built to that standard.

Agents raise the stakes again, because they act as well as answer. Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, citing rising cost, unclear business value and weak risk controls ([Gartner, Jun 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). An agent working from unclear definitions and unenforced access rules is exposed on all three counts. I trace one such failure, step by step, in [Agents don't fail on reasoning. They fail on context](/notes/agents-fail-on-context).

Budgets are moving accordingly. Futurum found that nearly 59% of enterprises with $100 million or more in annual revenue are directing new budget to semantic layers: 44.5% plan to increase spending over the next 24 months and a further 14.4% plan to adopt one for the first time ([Futurum, Mar 2026](https://futurumgroup.com/press-release/enterprise-data-analytics-survey-finds-59-investing-in-semantic-layers-as-critical-ai-infrastructure/)).

## Is a context layer the same as a semantic layer?

Mostly, with a wider remit. "Context layer" is the term increasingly used for everything an AI system needs to answer and act correctly. That includes the semantic layer's metrics, entities, access rules and lineage, plus business rules, reference documents and the controlled routes through which agents reach data.

Microsoft's framing is similar. It describes Fabric IQ as a shared layer combining OneLake data, trusted metrics from Power BI semantic models and operational context, so that people and agents share an understanding of the business ([Microsoft, Sep 2026](https://azure.microsoft.com/blog/fabcon-and-sqlcon-2026-in-barcelona-building-the-data-foundation-for-microsoft-copilot-and-agents/)). Gartner goes further, arguing that as AI moves from assisting to executing work, control of enterprise context becomes a source of economic power ([Gartner, Apr 2026](https://www.gartner.com/en/newsroom/press-releases/2026-04-02-gartner-expects-most-enterprises-to-abandon-assistive-ai-for-outcome-focused-workflow-by-2028)).

Whatever the label, the semantic layer is the core of it. It is also the part most organisations can start on now, with tools they already own.

## What should a budget holder ask for?

You do not need to evaluate tools to make progress. Ask your head of data for one page per metric in the monthly board pack, covering:

- the current definitions, plural where there are several, and where each is calculated;
- the named business owner, or a plain statement that there is none;
- the reports, spreadsheets and AI tools that use it;
- the access rules that apply, and whether they are enforced in the data or only in the report.

The gaps on those pages are the work. Often the tooling exists already. What is missing is decisions and ownership, and those cost time from senior people rather than money for software.

Be wary of two common responses. The first is a tool purchase presented as the fix: a new semantic layer product bought before anyone has agreed what gross margin means will faithfully store three definitions instead of one. The second is a programme to define every metric in the business at once. It stalls under its own weight, because most metrics have no one waiting for them. Start with the metrics people already argue about, finish those, and extend from there as AI use cases create demand for more.

The work itself is split. The data team builds and maintains the model, the tests and the access rules. The business owners decide what each metric means and approve changes to it. If either half is missing, the result is either a well-built model nobody trusts or an agreed glossary nobody can query.

## The decision

Before any AI assistant answers questions about the metrics in your monthly board pack, give each one a named business owner and one signed-off written definition.

Start with the board pack because it is short, visible and already argued over. Put the owners in a room with the competing definitions, agree which one keeps the name, and give the others new names. Record the result in the semantic model your reporting already uses, with a version and a date. Then let Copilot or any agent near those metrics, and not before.
