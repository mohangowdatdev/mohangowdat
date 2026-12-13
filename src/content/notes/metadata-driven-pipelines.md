---
title: "Metadata-driven pipelines: how a small team scales"
description: "Hand-built pipelines scale with headcount. A metadata-driven framework scales with configuration. How two to ten people run hundreds of sources."
published: 2026-12-13
reviewed: 2026-12-13
cluster: "AI-ready data"
thesis: 4
summary: "Most data estates grow one hand-built pipeline at a time, so the size of the team becomes the size of the estate. A metadata-driven framework turns that around: one tested pattern for ingestion, logging, retries, watermarks and replay, and one row of configuration per source. Adding the hundredth source becomes a reviewed change to a table, not a project, and the same rows become the start of the lineage, ownership and quality evidence that AI depends on."
decision: "Before your team builds another pipeline by hand, decide that the next ten sources will arrive as rows in a control table, and name the one person who owns the framework."
keyTakeaways:
  - "Hand-built pipelines scale with headcount. A metadata-driven framework scales with configuration, so a team of two to ten can run hundreds of sources."
  - "In Fivetran's 2026 benchmark, a vendor survey of large enterprises, data teams spent 53% of engineering time on pipeline maintenance and saw 4.7 pipeline breaks a month."
  - "Put everything that should behave the same into one tested framework: ingestion, logging, retries, watermarks, replay and quality checks. Put everything that differs into a row of metadata."
  - "The same rows that drive the pipelines record what each source is, who owns it and where it lands: the start of the evidence AI-ready data needs."
  - "Frameworks fail when nobody owns them, when the configuration turns into a programming language, or when every edge case is forced through them."
sources:
  - label: "The enterprise data infrastructure benchmark report 2026"
    publisher: "Fivetran"
    date: "Mar 2026"
    url: "https://www.fivetran.com/blog/the-enterprise-data-infrastructure-benchmark-report-2026"
  - label: "Build large-scale data copy pipelines with metadata-driven approach in copy data tool"
    publisher: "Microsoft Learn"
    date: "Nov 2026"
    url: "https://learn.microsoft.com/en-us/azure/data-factory/copy-data-tool-metadata-driven"
  - label: "Create pipelines with sdp-meta"
    publisher: "Databricks"
    date: "Sep 2026"
    url: "https://docs.databricks.com/aws/en/ldp/developer/sdp-meta"
  - label: "From chaos to scale: templatizing Spark Declarative Pipelines with DLT-META"
    publisher: "Databricks"
    date: "Jan 2026"
    url: "https://www.databricks.com/blog/chaos-scale-templatizing-spark-declarative-pipelines-dlt-meta"
  - label: "Lack of AI-ready data puts AI projects at risk"
    publisher: "Gartner"
    date: "Feb 2025"
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk"
---

Most data estates are built the way they are asked for: one source at a time. Finance needs the ERP's invoices, so someone builds a pipeline. Sales needs the CRM, so someone builds another. Each is sensible on the day it is built. Five years later there are three hundred of them, each with its own logging, its own way of retrying, its own idea of what "yesterday" means, and a team whose week is spent keeping them alive.

That estate does not have a technology problem. It has an arithmetic problem: every new source adds work that never goes away. This essay is about the alternative, and about why it decides whether a small team can run an enterprise estate at all.

## Why does a data team run out of people before it runs out of budget?

Because a hand-built pipeline is not a one-off cost. It is a small, permanent liability. Someone has to patch it when the source changes, rerun it when it fails, and change it when the company changes a rule that every pipeline is meant to follow.

The numbers are large even in well-funded teams. In Fivetran's 2026 benchmark, a survey of 500 senior data and technology leaders at organisations with more than 5,000 staff, data teams spent 53% of engineering time on pipeline maintenance. Respondents reported an average of 4.7 pipeline breaks a month and 60.4 hours of downtime a month, with an average of 328 pipelines looked after by 35 full-time engineers ([Fivetran, Mar 2026](https://www.fivetran.com/blog/the-enterprise-data-infrastructure-benchmark-report-2026)). Fivetran sells managed pipelines, so read the figures as a vendor's survey. The direction matches what most heads of data will recognise: more than half the team's time goes on keeping yesterday's work running.

That ratio, roughly one engineer for every nine or ten pipelines, is the problem in one line. If the estate grows by adding pipelines, the team must grow with it. A team of six runs out of people somewhere around sixty sources. Move the slider and the team size to see where yours does.

<div data-fig="pipeline-scaling"></div>

The other line on that chart is the subject of this essay. It is nearly flat because the thing that grows is not code.

## What is a metadata-driven pipeline?

A metadata-driven pipeline is one generic pipeline that reads a table of instructions and does what each row says. The pipeline knows how to ingest data. The rows say what to ingest: which source, which object, full or incremental load, which column marks new data, where it lands, how often and who owns it.

This is not a niche idea. Microsoft's copy data tool for Azure Data Factory generates exactly this pattern. Its control table holds one row per object to copy, such as one table, and Microsoft's documentation says you can add or remove objects "by just updating the object names in control table instead of redeploying the pipelines" ([Microsoft Learn, Nov 2026](https://learn.microsoft.com/en-us/azure/data-factory/copy-data-tool-metadata-driven)). On Databricks, the sdp-meta project (formerly dlt-meta) compiles onboarding files written in JSON or YAML into specification tables, and generic pipelines read them at runtime to build bronze and silver flows ([Databricks, Sep 2026](https://docs.databricks.com/aws/en/ldp/developer/sdp-meta)). Databricks' own description of the result is the cleanest summary of the idea: the pipeline "remains unchanged as you add sources. Metadata controls behavior" ([Databricks, Jan 2026](https://www.databricks.com/blog/chaos-scale-templatizing-spark-declarative-pipelines-dlt-meta)).

The difference shows up most clearly in the change that adds a source. Add a few and compare what each approach asks a reviewer to read.

<div data-fig="add-source"></div>

One of those changes can be reviewed by a lead in minutes, and checked by a test that knows what a valid row looks like. The other is a new piece of software, written by whoever was free, that the team now owns for as long as the source exists.

## What belongs in the framework, and what belongs in the row?

The rule is simple to state. Everything that should behave the same for every source goes into the framework, once, with tests. Everything that differs between sources goes into the row.

In practice the framework carries the things teams most often get wrong when they rebuild them per pipeline: connection handling, incremental loading, logging, retries, replay after failure, schema checks, quality rules and promotion between environments. The row carries the facts about one source. Walk through the plate below; each numbered part is explained in turn.

<div data-fig="framework-plate"></div>

Two parts deserve a word for budget holders, because they are where hand-built estates quietly lose money.

The first is the **watermark**: the record of how far each source has been loaded, such as the last modified timestamp seen. Microsoft's pattern compares a watermark column to load only what changed since the last run, and a stored procedure writes the new watermark back when each copy completes ([Microsoft Learn, Nov 2026](https://learn.microsoft.com/en-us/azure/data-factory/copy-data-tool-metadata-driven)). Get this right once and every source loads incrementally. Get it wrong in one hand-built pipeline and you either pay to reload everything every night or silently miss rows.

The second is the **run log**. Every run of every source writes one line: what ran, from which watermark to which, how many rows, how long it took and whether it succeeded. It costs almost nothing to write. It is the single most useful table in the estate when something goes wrong.

## What happens when something breaks at two in the morning?

Something always breaks. A source system times out, a password expires, a supplier changes a file. The question is not whether, but how much work the failure creates the next morning.

In a hand-built estate the answer depends on who built the pipeline that failed. Some retry, some do not. Some can be rerun safely, some double-load the data if you try. In a metadata-driven estate every source fails the same way, and recovers the same way. Run the night below, then let one source fail.

<div data-fig="run-replay"></div>

The point of the replay is not cleverness. It is that a junior engineer, or an on-call colleague from another team, can recover any source with the same command, because the framework guarantees that reloading from the last good watermark neither duplicates nor drops a row. That guarantee is what lets a small team sleep.

## What does this look like on a real estate?

I lead architecture and delivery on an Azure medallion lakehouse for a FTSE-listed group. It brings together more than fifteen operating companies, ingests 450 to 500 tables a day from multiple ERPs through one framework configured per source, processes more than 80 million rows in each ETL cycle and promotes changes through nine environments ([details on the work page](/work)).

The pipeline count stays a little over thirty, not five hundred, because the tables are rows rather than code. A new source is a change to configuration that goes through the same review and promotion gates as everything else. That is what lets a small team run an estate of that breadth without drowning in it.

The lesson I would pass on is the one that surprised me. The hard part of a multi-company estate is not volume. The framework handles volume. The hard part is agreeing what a customer, a product and a month mean across fifteen companies, which is a different problem, covered in [what a semantic layer is](/notes/what-a-semantic-layer-is). A framework frees the team's time for exactly that work.

## Why does this matter for AI?

Gartner expects organisations to abandon 60% of AI projects that are not supported by AI-ready data through 2026 ([Gartner, Feb 2025](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)). Much of what "AI-ready" demands is not new data. It is facts about the data: where it came from, who owns it, whether it passed its checks, who may see it and what it costs to keep fresh. I group those facts into six signals: quality, lineage, definitions, access, cost and evidence (the [readiness check](/readiness) scores an estate against them, and [your AI project didn't stall at the model](/notes/your-ai-project-didnt-stall-at-the-model) makes the wider case).

A hand-built estate keeps those facts in people's heads and in three hundred slightly different pieces of code. A metadata-driven estate keeps them in a table, because the pipelines need them to run. Add a few columns the pipelines do not strictly need, such as owner, sensitivity and cost centre, and the control table becomes the first draft of your data catalogue. Pick a signal below to see which parts of one row answer for it.

<div data-fig="metadata-row"></div>

This is why I treat the framework as the foundation of the context layer rather than as plumbing. An agent, an auditor or a CFO asking "where did this number come from, and who answers for it?" gets an answer from a query, not from a meeting. The same metadata is what lets [agents work from governed context](/notes/agents-fail-on-context), and what makes [governance evidence](/notes/eu-ai-act-for-data-teams) something you export rather than reconstruct.

## Where does metadata-driven go wrong?

It is not free, and it is not always right. Four failures come up again and again.

- **Nobody owns the framework.** The framework is a product with one customer: your own team. If nobody is named as its owner, it drifts, forks and collects workarounds until it is a second legacy system. Open-source frameworks do not remove this. Databricks says plainly that sdp-meta, like every project in its Labs account, exists for exploration only and comes without support or service levels ([Databricks, Sep 2026](https://docs.databricks.com/aws/en/ldp/developer/sdp-meta)). If you adopt it, you own it.
- **The configuration becomes a programming language.** When rows start to carry conditions, loops and snippets of code, you have rebuilt software in a format with no tests and no debugger. Metadata should describe sources, not program them.
- **Every edge case is forced through it.** Most sources fit the pattern. A few do not: a supplier's spreadsheet, an API with odd paging, a mainframe extract. Those deserve a small, bespoke step that the framework calls and logs, not a dozen new switches that every other source must now carry.
- **It arrives too early.** With a handful of sources, a framework costs more than it saves. In the illustrative model in Fig. 1 the lines cross at about fifteen sources. Below that, build simply and keep the pattern consistent, so moving to a framework later is a refactor rather than a rewrite.

## How do you move an existing estate without a rewrite?

Not in one go. The order that works is the same one I recommend for [Synapse to Fabric](/notes/synapse-to-fabric-is-a-decision): decide per workload rather than per estate.

1. **Inventory.** List every pipeline with its source, owner, schedule and the pattern it follows. Most estates find that a few patterns cover most of the pipelines.
2. **Build the framework for the commonest pattern.** Usually incremental loading of tables from a relational source into bronze. Test it properly, including replay.
3. **Close the front door.** From that day, every new source arrives as a row. This stops the problem growing while you fix it.
4. **Move existing sources in batches**, starting with the ones that break most often. Retire each hand-built pipeline once its row has run cleanly for a few cycles.
5. **Name the owner** and give them time to look after the framework, not just the backlog.

None of this needs a new platform. Data Factory, Fabric and Databricks all support the pattern today, and the framework moves with you if the platform changes.

## The decision

Before your team builds another pipeline by hand, decide that the next ten sources will arrive as rows in a control table, and name the one person who owns the framework.

Ask your data lead one question this week: if we added fifty sources next year, how many more people would we need? If the answer is a number greater than zero, the estate is scaling by headcount. The decision left is whether to keep paying for that, or to build the framework once.
