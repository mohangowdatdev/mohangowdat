---
title: "Synapse to Fabric is a decision, not a lift-and-shift"
description: "Microsoft has announced no Synapse retirement, but its direction is Fabric. A workload-by-workload framework: move, rebuild, retire or keep."
published: 2026-12-03
reviewed: 2026-12-03
cluster: "Platforms"
thesis: 3
summary: "Microsoft has announced no retirement of Azure Synapse Analytics, but its direction is Fabric, so every Synapse estate faces a decision. Make it workload by workload, choosing to move, rebuild, retire or keep each one, rather than as a single lift-and-shift project that copies old cost onto a new platform."
decision: "Before anyone signs a migration estimate, commission an inventory of every Synapse workload with its owner, consumers, monthly cost and a verdict of move, rebuild, retire or keep."
keyTakeaways:
  - "Microsoft has announced no retirement of Synapse as a whole, but its direction is set by its preference for customers to move to Fabric."
  - "A lift-and-shift copies old cost and old complexity onto a new bill."
  - "Decide per workload: move, rebuild, retire or keep. Retire is the cheapest verdict and the one most often skipped."
  - "Fabric replaces per-service charges with shared capacity, so cost control becomes a question of capacity design and ownership."
  - "With OneLake and Snowflake reading each other's Iceberg tables, choosing Fabric no longer means choosing against every other engine."
sources:
  - label: "Synapse Analytics roadmap"
    publisher: "Directions on Microsoft"
    date: "Sep 2026"
    url: "https://www.directionsonmicrosoft.com/roadmap/ref/synapse-analytics"
  - label: "Microsoft Q4 FY 2026: AI demand accelerates Azure and enterprise growth"
    publisher: "Futurum"
    date: "Jul 2026"
    url: "https://futurumgroup.com/insights/microsoft-q4-fy-2026-ai-demand-accelerates-azure-and-enterprise-growth/"
  - label: "Microsoft and Snowflake: simplified interoperability with no data movement"
    publisher: "Microsoft Fabric blog"
    date: "2026"
    url: "https://blog.fabric.microsoft.com/en-GB/blog/microsoft-and-snowflake-simplified-interoperability-with-no-data-movement/"
  - label: "FabCon and SQLCon 2026 in Barcelona: building the data foundation for Microsoft Copilot and agents"
    publisher: "Microsoft"
    date: "Sep 2026"
    url: "https://azure.microsoft.com/blog/fabcon-and-sqlcon-2026-in-barcelona-building-the-data-foundation-for-microsoft-copilot-and-agents/"
---

Every organisation running Azure Synapse Analytics will have to decide what to do with it. The mistake is to treat that as one decision. It is dozens of small ones, one per workload, and the value of the exercise comes from making them separately.

## Is Microsoft retiring Azure Synapse Analytics?

No. Microsoft has announced no retirement of Synapse as a whole, and every core workload is still supported ([Directions on Microsoft, Sep 2026](https://www.directionsonmicrosoft.com/roadmap/ref/synapse-analytics)). If someone tells you Synapse has an end date, ask to see the announcement.

Support is not the same as investment, though. The same analysis describes Synapse's direction as set by Microsoft's preference for customers to migrate to Fabric, rather than by new or updated features. New capability lands in Fabric. Fabric passed 40,000 paid customers by mid-2026, up more than 60% a year ([Futurum, Jul 2026](https://futurumgroup.com/insights/microsoft-q4-fy-2026-ai-demand-accelerates-azure-and-enterprise-growth/)), and that is where Microsoft's roadmap, partner incentives and Copilot integration point.

So no deadline is forcing your hand. That is exactly why this is a decision rather than an emergency: you have time to choose well. The risk is spending that time either ignoring the question or answering it with one large migration project.

## Why is a lift-and-shift the expensive option?

A lift-and-shift treats the Synapse estate as one thing to be moved. It rarely is. A typical estate mixes dedicated SQL pools, serverless queries, Spark notebooks and pipelines, built by different people over several years for purposes that have since changed.

Moving all of it unchanged has three costs:

- **You pay to migrate workloads nobody uses.** Every estate accumulates reports, extracts and jobs whose audience has moved on.
- **You carry old design onto a new bill.** Hand-written pipelines and duplicate copies of the same data cost money on Fabric too, just in a different way. A migration is the natural moment to [move them onto one metadata-driven framework](/notes/metadata-driven-pipelines).
- **You miss the benefits.** What Fabric does well depends on how data is stored and modelled, not on where the code runs. Unchanged code gets unchanged results.

The estimate also hides a period of running both platforms side by side. Every month of overlap is a month of paying twice. A tighter scope means a shorter overlap.

## What actually changes when you move to Fabric?

Four changes matter at the budget level.

### One lake instead of many copies

OneLake is a single logical data lake for the whole organisation, attached to every Fabric workspace. Data is stored once in open Delta format, and each Fabric engine (Spark, SQL, Power BI) reads the same copy.

In many Synapse estates, the same data is copied between the lake, a dedicated SQL pool and Power BI import models. Each copy costs storage and refresh time, and each is a chance for the numbers to drift apart.

### Capacity instead of per-service billing

Synapse charges separately for each service: dedicated pools by provisioned size, serverless queries by data processed, Spark by compute time, pipelines by activity. Fabric is bought as capacity: a pool of compute of a chosen size that every workload assigned to it draws from. Short spikes are smoothed over time; sustained overuse leads to throttling.

That changes who manages cost and how. Under Synapse, a runaway query shows up as a line on the bill. Under Fabric, a heavy engineering job and the finance team's morning reports can compete for the same capacity, and the symptom is slow reports rather than a larger invoice. Cost control becomes a matter of capacity design, scheduling and ownership. Each capacity needs a named owner, and how its cost is split between teams is the subject of [Every AI dollar needs a cost owner](/notes/every-ai-dollar-needs-a-cost-owner).

### Direct Lake for reporting

Direct Lake lets Power BI semantic models read Delta tables in OneLake directly, without copying data into an import model or querying a SQL endpoint on every click. Where Power BI refreshes are slow or expensive today, this is often the most visible benefit of the move.

It only arrives if the reporting layer is modelled as clean Delta tables. A lift-and-shift of views from a dedicated SQL pool does not get you there.

### Interoperability instead of lock-in

The strongest objection to Fabric used to be lock-in. That objection has weakened. OneLake and Snowflake can now read each other's Iceberg tables in both directions without moving data, and the capability is generally available ([Microsoft Fabric blog, 2026](https://blog.fabric.microsoft.com/en-GB/blog/microsoft-and-snowflake-simplified-interoperability-with-no-data-movement/)). Fabric can also present its Delta tables in Iceberg format for other engines to read.

If part of your business runs on Snowflake or Databricks, choosing Fabric for the Microsoft side no longer has to mean another copy of everything. One copy of the data can serve several engines, which turns the platform question from "which one" into "which one for what". Which engines can read which tables today, and where the limits are, is set out in [One copy of the data, many engines](/notes/one-copy-many-engines).

## How do you decide, workload by workload?

Start with an inventory: every dedicated pool, serverless workload, Spark job and pipeline, with its owner, its consumers and its monthly cost. Then give each one of four verdicts.

| Verdict | What it means | When it fits | What to watch |
|---|---|---|---|
| **Move** | Port to Fabric with minimal change | Well built, actively used, already on Delta or driven by metadata | Prove the numbers match before switching off the original |
| **Rebuild** | Redesign onto Fabric patterns (lakehouse, warehouse, Direct Lake) | High value today, but brittle, slow or expensive | Scope creep; tie every rebuild to a named consumer |
| **Retire** | Switch it off | No owner, no recent consumer, or a duplicate of something else | Hidden consumers; check access logs and announce before removing |
| **Keep** | Leave on Synapse with a review date | Stable, cheap, no new demand, or blocked by a dependency | "Keep for now" quietly becoming permanent |

Retire is the cheapest verdict and the one most often skipped, because nobody wants to be the person who switched off a report someone needed. Usage logs answer that question better than opinion. Every workload retired is one you never have to migrate, test or pay to run twice.

Rebuild is where the budget goes, so it needs the hardest scrutiny. A rebuild is justified when it serves a consumer that matters now: a reporting estate moving to Direct Lake, or a set of semantic models that Copilot will read. A rebuild justified only by "it would be cleaner" can wait.

The way an estate was built decides how many workloads land in each column. On the Azure medallion lakehouse I work on for a FTSE-listed group, pipelines are metadata-driven and the data moves through bronze, silver and gold layers on Delta, with Data Factory, Databricks, Synapse and Power BI in the stack. That shape makes a workload a candidate for "move" rather than "rebuild": when a pipeline is described by configuration rather than hand-written code, and the data already sits in an open format, the platform underneath becomes much easier to change. If your estate is mostly hand-built, expect more rebuilds, and budget for them honestly.

## What should you answer before committing?

Before a migration estimate is signed, these questions should have written answers.

1. **What does each workload cost today, and who owns it?** Without a baseline, nobody can say whether Fabric is cheaper.
2. **Who consumes each workload?** Reports, extracts, applications and people. The consumers define what "done" means.
3. **How will capacity be designed and owned?** Whether production and development share a capacity, how teams are charged, and who is accountable when one runs hot.
4. **What stays outside Fabric, and how will it share data?** Databricks, Snowflake or other engines, and whether Iceberg or Delta interoperability removes the need to copy.
5. **Which semantic models will Copilot read?** Microsoft is bringing Fabric business context into Microsoft Copilot, with definitions and metrics from Power BI semantic models informing Copilot's answers ([Microsoft, Sep 2026](https://azure.microsoft.com/blog/fabcon-and-sqlcon-2026-in-barcelona-building-the-data-foundation-for-microsoft-copilot-and-agents/)). Whatever definitions sit in those models are what your users will be told.
6. **How long will both platforms run in parallel?** Put a date and a cost on the overlap, and hold the plan to it.
7. **Does the team have the skills?** Fabric changes how capacity, workspaces and security are administered. Plan the learning before go-live, not after.

If an answer is "we don't know yet", that is the first piece of work. It is far cheaper to find out now than halfway through a migration.

## The decision

Before anyone signs a migration estimate, commission an inventory of every Synapse workload with its owner, consumers, monthly cost and a verdict of move, rebuild, retire or keep.

The inventory turns one large, hard-to-challenge estimate into four short lists you can reason about. Sequence them in order of return: retire first, because it cuts run cost and migration scope at once; then move the clean workloads; then rebuild the ones tied to a consumer that matters now, such as a Copilot rollout. Give everything on the keep list a review date. Whichever way each workload goes, the outcome is then a choice you made, not a default you inherited.
