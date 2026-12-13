---
title: "One copy of the data, many engines: Iceberg, Delta, Fabric and Snowflake"
description: "Every copy of your data between platforms costs storage, pipelines and trust. Fabric, Databricks and Snowflake can now read one open copy. What that changes."
published: 2026-12-13
reviewed: 2026-12-13
cluster: "Platforms"
thesis: 8
summary: "For a decade, adding a second data platform meant building pipelines to copy data into it. In 2026 that changed: Fabric and Snowflake query each other's tables, Databricks lets any Iceberg engine read and write its managed tables, and Snowflake writes to tables that other catalogues own. One open copy can now serve many engines. The copies that remain should be exceptions with a reason, an owner and an expiry date, and the effort saved should go to the layer above: ownership, definitions, access, cost and evidence."
decision: "Approve no new pipeline that copies data from one platform to another unless it names one of four reasons, an owner and an expiry date. Everything else reads one copy in place."
keyTakeaways:
  - "Every copy of a table between platforms adds storage, a pipeline to run, a delay, a reconciliation job and another place where access rules can drift."
  - "Delta Lake and Apache Iceberg store a table as open Parquet files plus a log of commits, so any engine that reads the log reads the same table."
  - "As of December 2026, Fabric and Snowflake query each other's tables in general availability, and external engines can read and write Databricks' managed Iceberg tables."
  - "The limits are real: most tables still have one writing engine, metadata translation lags by seconds to minutes, and access rules do not yet travel fully with the files."
  - "Four reasons still justify a copy: residency, isolation, a feature gap or a measured performance need. Each copy needs an owner and an expiry date."
sources:
  - label: "Support for bi-directional data access with Microsoft Fabric (general availability)"
    publisher: "Snowflake"
    date: "Jan 2026"
    url: "https://docs.snowflake.com/en/release-notes/2026/other/2026-01-30-iceberg-microsoft-fabric-bidirectional-data-access-ga"
  - label: "Microsoft and Snowflake: delivering on the promise of openness and interoperability"
    publisher: "Microsoft"
    date: "Sep 2025"
    url: "https://www.microsoft.com/en-us/microsoft-fabric/blog/2025/09/16/microsoft-and-snowflake-delivering-on-the-promise-of-openness-and-interoperability/"
  - label: "Use Iceberg tables with OneLake"
    publisher: "Microsoft Learn"
    date: "Sep 2026"
    url: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-iceberg-tables"
  - label: "Advancing Apache Iceberg on Databricks: Iceberg v3 GA, open sharing, and unified governance"
    publisher: "Databricks"
    date: "May 2026"
    url: "https://www.databricks.com/blog/unity-catalog-and-next-era-apache-icebergtm"
  - label: "Read Delta tables with Iceberg clients (Iceberg reads, formerly UniForm)"
    publisher: "Databricks"
    date: "Sep 2026"
    url: "https://docs.databricks.com/aws/en/delta/iceberg-reads"
  - label: "Access Databricks tables from Apache Iceberg clients"
    publisher: "Databricks"
    date: "Dec 2026"
    url: "https://docs.databricks.com/aws/en/external-access/iceberg"
  - label: "Write support for externally managed Apache Iceberg tables and catalog-linked databases (general availability)"
    publisher: "Snowflake"
    date: "Oct 2025"
    url: "https://docs.snowflake.com/en/release-notes/2025/other/2025-10-17-iceberg-external-writes-cld-ga"
  - label: "Apache Iceberg tables: write support for Databricks Unity Catalog on Azure (general availability)"
    publisher: "Snowflake"
    date: "Apr 2026"
    url: "https://docs.snowflake.com/release-notes/2026/other/2026-04-06-iceberg-write-support-azure-unity-catalog"
  - label: "Access externally managed Apache Iceberg tables through Snowflake Horizon Catalog (general availability)"
    publisher: "Snowflake"
    date: "Oct 2026"
    url: "https://docs.snowflake.com/release-notes/2026/other/2026-10-29-externally-managed-iceberg-tables-horizon-irc-ga"
  - label: "Apache Iceberg tables"
    publisher: "Snowflake"
    date: "2026"
    url: "https://docs.snowflake.com/en/user-guide/tables-iceberg"
  - label: "Iceberg table spec"
    publisher: "Apache Iceberg"
    date: "2026"
    url: "https://iceberg.apache.org/spec/"
  - label: "Universal Format (UniForm)"
    publisher: "Delta Lake"
    date: "2026"
    url: "https://docs.delta.io/latest/delta-uniform.html"
  - label: "Microsoft Q4 FY2026: AI demand accelerates Azure and enterprise growth"
    publisher: "Futurum"
    date: "Jul 2026"
    url: "https://futurumgroup.com/insights/microsoft-q4-fy-2026-ai-demand-accelerates-azure-and-enterprise-growth/"
---

For most of the last decade, a company that ran two data platforms ran two copies of its data. The warehouse held one, the lake held another, and a pipeline between them copied on a schedule. Add a third engine for data science, or an AI agent with its own extract, and you added a third copy. The long argument about warehouse versus lakehouse was, underneath, an argument about where the master copy should live, because every other platform would get a copy of it.

That argument is ending. On 30 January 2026, Snowflake made bi-directional data access with Microsoft Fabric generally available: Fabric can query Snowflake-managed Iceberg tables, and Snowflake can query OneLake tables through OneLake's table APIs ([Snowflake, Jan 2026](https://docs.snowflake.com/en/release-notes/2026/other/2026-01-30-iceberg-microsoft-fabric-bidirectional-data-access-ga)). In May, Databricks made managed Iceberg tables in Unity Catalog generally available, readable and writable from any engine through Unity Catalog's Iceberg REST Catalog APIs ([Databricks, May 2026](https://www.databricks.com/blog/unity-catalog-and-next-era-apache-icebergtm)). In October, Snowflake opened its Horizon catalogue so that external engines such as Spark, Trino and DuckDB can read and write externally managed Iceberg tables through it, also in general availability ([Snowflake, Oct 2026](https://docs.snowflake.com/release-notes/2026/other/2026-10-29-externally-managed-iceberg-tables-horizon-irc-ga)).

Fabric alone passed 40,000 paid customers by mid-2026 ([Futurum, Jul 2026](https://futurumgroup.com/insights/microsoft-q4-fy-2026-ai-demand-accelerates-azure-and-enterprise-growth/)). For any estate that runs it next to Databricks or Snowflake, the three platforms can now read the same copy of the data. That moves the expensive decisions. Where the data is stored matters less. Who owns each table, what it means, who may read it and who pays for the reading matter more.

## What does a copy of the data actually cost?

A copy looks cheap because storage is cheap. Storage is the smallest of its costs. Five arrive with every copy:

- **Storage**, paid once per copy. The smallest line, and often the only one in the estimate.
- **A pipeline**, which has to be built, scheduled, monitored and fixed when the source schema changes.
- **Staleness.** A copy is as old as its last successful run. A dashboard on the copy and an agent on the source disagree for hours every day.
- **Reconciliation.** When two copies disagree, someone has to find out why, and the people reading both stop trusting either.
- **Access drift.** Every copy needs its own permissions. They start identical and drift apart, and the copy with the weakest rules is the one that leaks.

Here is one orders table served to four engines, first with a copy each and then with one copy read in place. Press play to run a day.

<div data-fig="copies-or-one"></div>

The numbers are illustrative; the pattern is not. With a copy per engine, the engines agree with the source for only part of the day, and the agent reading a daily extract is never quite current. With one copy, there is nothing to reconcile, because every engine reads the same commit. This matters more as agents arrive: an agent that answers from a stale copy answers confidently from yesterday, which is a context failure, not a reasoning one (I make that case in [Agents don't fail on reasoning](/notes/agents-fail-on-context)).

## What is an open table format, in plain terms?

A table in Delta Lake or Apache Iceberg is two things sitting in ordinary cloud storage: data files, usually Parquet, and a log of metadata that says which files make up the table at each point in time. Every write adds new files and commits a new entry to the log. A reader looks at the latest entry, or an older one, and reads exactly the files it lists. In Iceberg's own terms, a snapshot is the state of a table at a point in time, including the set of all its data files, and a commit swaps the pointer to a new metadata file ([Apache Iceberg, 2026](https://iceberg.apache.org/spec/)).

Two consequences matter to whoever signs the budget. First, the files are not locked inside an engine. Any engine that understands the log can read the table, and the vendor's own engine becomes one reader among several. Second, history comes with the format. Old commits stay in the log until someone expires them, so you can query the table as it was last Tuesday, which is exactly what an auditor or a model-risk reviewer will ask for.

<div data-fig="inside-open-table"></div>

Delta and Iceberg are two dialects of the same idea, and the line between them is fading. Databricks can generate Iceberg metadata alongside a Delta table's own log, without rewriting the Parquet files, so Iceberg clients can read Delta tables ([Databricks, Sep 2026](https://docs.databricks.com/aws/en/delta/iceberg-reads)). OneLake does it in both directions through what Microsoft calls metadata virtualisation: Iceberg tables can be read as Delta, and Delta tables as Iceberg ([Microsoft Learn, Sep 2026](https://learn.microsoft.com/en-us/fabric/onelake/onelake-iceberg-tables)). The data files stay where they are. Only the log is translated.

The formats are still moving. Version 3 of the Iceberg specification adds deletion vectors, row lineage and new types such as variant and geospatial ([Apache Iceberg, 2026](https://iceberg.apache.org/spec/)), and Databricks made Iceberg v3 generally available in May ([Databricks, May 2026](https://www.databricks.com/blog/unity-catalog-and-next-era-apache-icebergtm)). Not every engine supports every v3 feature yet, which matters below.

## Which engines can read which tables today?

The honest answer changes every quarter, so here is the state as of December 2026, taken from the vendors' own release notes and documentation. Status matters. General availability means the vendor supports it in production. Preview and beta mean it may still change.

<div data-fig="engine-matrix"></div>

Three things stand out. Fabric and Snowflake now meet in the middle, in both directions; in September 2025 the Fabric-to-Snowflake direction was still in preview ([Microsoft, Sep 2025](https://www.microsoft.com/en-us/microsoft-fabric/blog/2025/09/16/microsoft-and-snowflake-delivering-on-the-promise-of-openness-and-interoperability/)), and by January 2026 it was generally available. Databricks and Snowflake have both opened their catalogues to outside engines through the same open protocol, the Iceberg REST Catalog. And the capabilities still in preview or beta are almost all about access rules, which is where the limits begin.

## Where does the promise stop?

Reading one copy from several engines is now routine. Four things still need design.

**Most tables still have one writer.** Iceberg clients can read a Databricks Delta table through Iceberg reads, but they cannot write to it ([Databricks, Sep 2026](https://docs.databricks.com/aws/en/delta/iceberg-reads)). The open-source Delta Lake documentation is blunter: an external writer on the Iceberg side of such a table "may destroy your Delta table and cause data loss" ([Delta Lake, 2026](https://docs.delta.io/latest/delta-uniform.html)). Managed Iceberg tables in Unity Catalog and Snowflake's externally managed tables do accept writes from other engines, and Snowflake can now write to Unity Catalog tables on Azure ([Snowflake, Apr 2026](https://docs.snowflake.com/release-notes/2026/other/2026-04-06-iceberg-write-support-azure-unity-catalog)). Even so, the safe pattern is one owning engine per table and every other engine reading. Decide the writer for each table and write it down.

**Translation takes time, and has limits.** OneLake's metadata conversion takes between 5 seconds and 2 minutes, and Microsoft advises changing a source table less often than once every 2 minutes. It handles Parquet data files only, and tables with fewer than 5,000 commits. Several Iceberg v3 features, including row lineage, default values and the variant and geospatial types, are not supported yet ([Microsoft Learn, Sep 2026](https://learn.microsoft.com/en-us/fabric/onelake/onelake-iceberg-tables)). That is fine for analytics refreshed every few minutes. It is not fine for a table that changes every few seconds.

**Access rules do not fully travel with the files.** A Parquet file has no idea who may read it. Catalogues enforce access, and each platform has its own. Snowflake's Horizon catalogue applies Snowflake's role-based access control to external engines, but access to a table protected by a Snowflake data protection policy is still in preview ([Snowflake, Oct 2026](https://docs.snowflake.com/release-notes/2026/other/2026-10-29-externally-managed-iceberg-tables-horizon-irc-ga)). Databricks' cross-engine attribute-based access control for external Iceberg engines is in beta ([Databricks, May 2026](https://www.databricks.com/blog/unity-catalog-and-next-era-apache-icebergtm)). Until those mature, the rule is simple: the catalogue that owns a table enforces access to it, and other engines reach the table only through that catalogue, never with standing keys to the storage. Unity Catalog hands external engines temporary storage credentials that expire after an hour by default ([Databricks, Dec 2026](https://docs.databricks.com/aws/en/external-access/iceberg)). That is the pattern to insist on.

**Reading in place is not free.** No copy does not mean no bill. Snowflake still charges for the warehouse compute that queries an Iceberg table, and reading across clouds or regions incurs transfer charges, on Snowflake's bill or your cloud provider's depending on where the table lives ([Snowflake, 2026](https://docs.snowflake.com/en/user-guide/tables-iceberg)). Put the shared copy in the region where most of the reading happens, and attribute every engine's reads to a team, a point I return to in [Every AI dollar needs a cost owner](/notes/every-ai-dollar-needs-a-cost-owner).

## When is a copy still the right answer?

Copies are not wrong. Unexamined copies are. Four reasons still justify one:

1. **Residency or sovereignty.** The data must stay in a jurisdiction, tenant or contract boundary that the reading engine sits outside.
2. **Isolation.** A consumer needs a frozen version or must be shielded from the source's changes: an external party, a regulator's snapshot, a model's training set. Time travel covers short horizons. A copy covers anything that must outlive the log's retention.
3. **A feature gap.** The reading engine cannot yet handle a feature the table uses, such as a v3 type or a delete format.
4. **A measured performance or cost need.** The read path is demonstrably too slow for an application, or crosses a region on every query.

Each reason is either specific or temporary, which is why every copy should carry an owner and an expiry date. Run a copy you have today through the questions.

<div data-fig="copy-or-not"></div>

## What moves up when storage stops being the decision?

When engines share one copy, the platform decision gets smaller. If you are working out what to do with Synapse, it means choosing Fabric no longer has to mean choosing against Databricks or Snowflake for the rest of the business ([Synapse to Fabric is a decision](/notes/synapse-to-fabric-is-a-decision)). The work does not disappear. It moves up, into the layer between the shared files and everything that reads them, and it maps onto the six signals I use to judge whether data is ready for AI.

<div data-fig="work-moves-up"></div>

Two of those signals change most. Definitions: one copy of the orders table still allows three definitions of revenue on top of it, so the semantic model remains where meaning is agreed ([What a semantic layer is](/notes/what-a-semantic-layer-is)). And access: with one copy, a policy written once protects every reader, but only if every reader goes through the catalogue that enforces it. A copy-per-engine estate multiplies every one of these jobs by the number of engines. A one-copy estate does each of them once.

The saving from retiring copy pipelines is real but modest. The larger return is that every engine, including the agents that will ask your data questions next year, reads the same numbers under the same rules. You can score your own estate against the six signals with the [readiness check](/readiness).

## The decision

Approve no new pipeline that copies data from one platform to another unless it names one of four reasons (residency, isolation, a feature gap or a measured performance need), a named owner and an expiry date. Everything else reads one copy in place, through the catalogue that owns it.

Then ask your data lead one question this month: how many copies of our customer and orders tables exist, on which platforms, and who owns each one? If nobody can answer within a day, that inventory is the first piece of work.
