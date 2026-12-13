---
title: "The EU AI Act for data teams: what has to exist by December 2027"
description: "High-risk AI obligations apply from 2 December 2027. An authority will test lineage, logs and documentation, not policies. What a data team has to build, and when."
published: 2026-12-13
reviewed: 2026-12-13
cluster: "Governance"
thesis: 7
summary: "The Digital Omnibus moved the EU AI Act's high-risk obligations for Annex III systems, such as hiring and credit scoring, to 2 December 2027. It did not soften what they require: data governance for training data, technical documentation, automatic logs kept for at least six months, human oversight and records kept for ten years. Each of those is something a data platform either holds or does not. Build the evidence into the platform now, while it is a design decision, rather than reconstructing it before an audit."
decision: "Before the end of the first quarter of 2027, list every AI system that scores, ranks or decides about people, classify each one, and give each high-risk system an owner and a dated plan for lineage, logs, retention and documentation."
keyTakeaways:
  - "Annex III high-risk obligations now apply from 2 December 2027, and Annex I from 2 August 2028. The Omnibus moved the dates; it did not soften the record-keeping duties."
  - "An authority tests what exists: lineage it can follow, logs it can read, documentation it can match to the data. A policy document states intent, which is not evidence."
  - "Every core obligation maps to an artefact a data team builds: lineage and test history (Article 10), datasheets (Annex IV), decision logs kept six months or more (Articles 12, 19 and 26), oversight records and a ten-year evidence pack (Article 18)."
  - "Platform defaults are not a retention policy. Databricks keeps audit and lineage system tables for 395 days by default; Purview Audit Standard keeps 180 days."
  - "Fines for breaching provider or deployer obligations reach €15 million or 3% of worldwide turnover, whichever is higher, and the lower of the two for SMEs."
sources:
  - label: "Regulation (EU) 2026/1744 (Digital Omnibus on AI), amending Regulation (EU) 2024/1689"
    publisher: "EUR-Lex"
    date: "Jul 2026"
    url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj"
  - label: "The EU AI Act deadline moved. The record-keeping obligation did not."
    publisher: "IAPP"
    date: "Dec 2026"
    url: "https://iapp.org/news/a/the-eu-ai-act-deadline-moved-the-record-keeping-obligation-did-not"
  - label: "AI Act, Article 6: classification rules for high-risk AI systems"
    publisher: "AI Act Explorer"
    date: "2026"
    url: "https://artificialintelligenceact.eu/article/6/"
  - label: "AI Act, Annex III: high-risk AI systems"
    publisher: "AI Act Explorer"
    date: "2026"
    url: "https://artificialintelligenceact.eu/annex/3/"
  - label: "AI Act, Article 10: data and data governance"
    publisher: "AI Act Explorer"
    date: "2026"
    url: "https://artificialintelligenceact.eu/article/10/"
  - label: "AI Act, Annex IV: technical documentation"
    publisher: "AI Act Explorer"
    date: "2026"
    url: "https://artificialintelligenceact.eu/annex/4/"
  - label: "AI Act, Article 12: record-keeping"
    publisher: "European Commission AI Act Service Desk"
    date: "Jul 2026"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-12"
  - label: "AI Act, Article 19: automatically generated logs"
    publisher: "European Commission AI Act Service Desk"
    date: "Jul 2026"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-19"
  - label: "AI Act, Article 26: obligations of deployers of high-risk AI systems"
    publisher: "European Commission AI Act Service Desk"
    date: "Jul 2026"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26"
  - label: "AI Act, Article 18: documentation keeping"
    publisher: "AI Act Explorer"
    date: "2026"
    url: "https://artificialintelligenceact.eu/article/18/"
  - label: "AI Act, Article 4: AI literacy"
    publisher: "European Commission AI Act Service Desk"
    date: "Jul 2026"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4"
  - label: "AI Act, Article 99: penalties"
    publisher: "European Commission AI Act Service Desk"
    date: "Jul 2026"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99"
  - label: "AI Act, Article 83: formal non-compliance"
    publisher: "European Commission AI Act Service Desk"
    date: "Jul 2026"
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-83"
  - label: "Monitor account activity with system tables"
    publisher: "Microsoft Learn (Azure Databricks)"
    date: "2026"
    url: "https://learn.microsoft.com/en-us/azure/databricks/admin/system-tables/"
  - label: "Lineage system tables reference"
    publisher: "Microsoft Learn (Azure Databricks)"
    date: "2026"
    url: "https://learn.microsoft.com/en-us/azure/databricks/admin/system-tables/lineage"
  - label: "Manage audit log retention policies"
    publisher: "Microsoft Learn (Microsoft Purview)"
    date: "2026"
    url: "https://learn.microsoft.com/en-us/purview/audit-log-retention-policies"
  - label: "Data lineage in classic Microsoft Purview Data Catalog"
    publisher: "Microsoft Learn (Microsoft Purview)"
    date: "2026"
    url: "https://learn.microsoft.com/en-us/purview/data-gov-classic-lineage"
---

On 24 July 2026 the EU published the Digital Omnibus on AI, and three days later it was law. Its headline change was a delay. The obligations for stand-alone high-risk AI systems, the Annex III list that covers hiring, credit scoring and the pricing of life and health insurance, moved from 2 August 2026 to 2 December 2027. Those for AI built into regulated products, under Annex I, moved to 2 August 2028 ([EUR-Lex, Jul 2026](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)).

Plenty of organisations read that as a reprieve. It is a deadline with a date on it. And what has to exist on that date is mostly not legal work. It is data engineering.

That is the thesis behind this essay: **governance is an engineering problem, not a policy document.** When a market surveillance authority examines a high-risk system, it will not be satisfied by a description of good intentions. It will ask for lineage it can follow, logs it can read and documentation it can match to the data. Either your platform holds those records, or someone has to rebuild them under pressure.

## What changed, and what did not?

The Omnibus moved the high-risk dates by 16 months for Annex III and 12 months for Annex I. It did not move everything, and it did not weaken the requirements it delayed.

<div data-fig="act-timeline"></div>

Three things are already in force. Since 2 February 2025, providers and deployers of any AI system have had to take measures to build the AI literacy of the staff who use it on their behalf; the Omnibus rewrote that duty but kept it ([AI Act Service Desk, Article 4](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4)). Since 2 August 2025, the rules for general-purpose AI models and the penalties regime have applied. And since 2 August 2026, the Article 50 transparency duties have applied: tell people when they are dealing with an AI system, and mark content it generates.

The record-keeping duties are the ones data teams should read closely. As the IAPP put it in December, the deadline moved and the record-keeping obligation did not: Article 12 was not softened, it was only deferred with the rest of the high-risk regime ([IAPP, Dec 2026](https://iapp.org/news/a/the-eu-ai-act-deadline-moved-the-record-keeping-obligation-did-not)). The extra 16 months are time to build. They are not a signal that the bar has dropped.

## Are you in scope?

Most companies with an AI programme will have some systems in scope and many that are not. The test starts with Annex III, which lists eight areas: biometrics, critical infrastructure, education, employment, access to essential private and public services, law enforcement, migration and the administration of justice ([AI Act Explorer, Annex III](https://artificialintelligenceact.eu/annex/3/)). For a typical mid-sized business, two of them matter most. Employment covers systems that filter applications, evaluate candidates, allocate tasks or monitor performance. Essential services covers systems that assess creditworthiness, set credit scores, or assess risk and set prices for life and health insurance.

Article 6 then adds an exit and a trap. The exit: a system in an Annex III area is not high-risk if it only performs a narrow procedural or preparatory task, or improves work a person has already finished, without materially influencing the decision. The trap: a system that profiles people in an Annex III area is always high-risk ([AI Act Explorer, Article 6](https://artificialintelligenceact.eu/article/6/)). A provider that relies on the exit has to document its assessment before the system goes live. That assessment is itself a record an authority can ask for.

<div data-fig="scope-check"></div>

The second question is your role. A provider develops the system, or has it developed, and puts it on the market or into service under its own name. A deployer uses it. If your data team built a credit model that your lending team uses, you are probably both. If you bought a screening tool from a vendor, you are a deployer, and you still carry duties of your own.

## What will an authority actually ask for?

Read the high-risk articles with a data engineer's eye and they turn into a list of artefacts. Five matter most.

**Data governance (Article 10).** Training, validation and test data must be covered by documented practices: design choices, where the data came from and why it was collected, how it was prepared (annotation, labelling, cleaning, enrichment, aggregation), what it is assumed to measure, an examination for bias, measures against the biases found, and the gaps that remain. The data must be relevant, sufficiently representative and, as far as possible, free of errors and complete ([AI Act Explorer, Article 10](https://artificialintelligenceact.eu/article/10/)). In engineering terms, that is lineage from source to training set, plus data quality tests whose results are kept.

**Technical documentation (Article 11 and Annex IV).** Annex IV asks for datasheets describing the training data: its provenance, scope and main characteristics, how it was obtained and selected, labelling procedures and cleaning methods ([AI Act Explorer, Annex IV](https://artificialintelligenceact.eu/annex/4/)). Written by hand once, a datasheet goes stale at the next release. Generated from catalogue metadata at every release, it stays true.

**Logging (Articles 12, 19 and 26).** High-risk systems must "technically allow for the automatic recording of events (logs) over the lifetime of the system", enough to identify risks, support post-market monitoring and let the deployer monitor operation ([AI Act Service Desk, Article 12](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-12)). Providers must keep the logs under their control for at least six months, longer where the system's purpose or other law requires ([Article 19](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-19)). Deployers carry the same six-month floor for the logs they control ([Article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26)).

**Human oversight (Articles 14 and 26).** Deployers must assign oversight to people with the competence, training and authority to do it. The evidence is a record of who reviewed which output, and whether they overrode it.

**Documentation keeping (Article 18).** Providers must keep the technical documentation, quality management records and declaration of conformity available to authorities for ten years after the system is placed on the market ([AI Act Explorer, Article 18](https://artificialintelligenceact.eu/article/18/)).

Pick any of them below to see the artefact, where it lives on a Microsoft or Databricks estate, and how you would show it.

<div data-fig="obligation-trace"></div>

None of this needs exotic tooling. On Databricks, Unity Catalog already writes table and column lineage to system tables, with who generated each link and when ([Microsoft Learn, Lineage system tables](https://learn.microsoft.com/en-us/azure/databricks/admin/system-tables/lineage)). The same documentation is candid that lineage is captured for a subset of reads and writes, so the gaps need testing rather than assuming. On Microsoft estates, plan around where governance is heading: the classic Microsoft Purview data governance experience is in maintenance mode until 12 November 2027, three weeks before the Annex III date, as Microsoft consolidates its governance capabilities into Fabric ([Microsoft Learn, Purview](https://learn.microsoft.com/en-us/purview/data-gov-classic-lineage)). A governance build that starts in 2027 should not start on the classic tool.

## Why is a policy document not enough?

Most organisations already have an AI policy, and many have a data governance policy approved at board level. Both are useful. Neither is evidence.

A policy says what should happen. An authority wants to see what did happen, to this system, with this data, on these dates. Ask a policy document which dataset trained the model, and it tells you that training data "is subject to appropriate quality and bias review". Ask it who could change that dataset, and it tells you access is restricted. Ask it what the system decided about one applicant last March, and it has nothing to say.

<div data-fig="auditor-asks"></div>

This is the difference the thesis turns on. A policy can be written in a fortnight by people who have never seen the platform. Evidence has to be produced by the platform as it runs, which means someone has to design it in. Lineage that is captured automatically, tests whose results are stored, a decision log that is append-only, access enforced in the catalogue rather than described in a wiki: these cost little when they are part of the build. Reconstructed from emails and exports a month before an inspection, they cost a great deal and convince nobody.

It is also why the work belongs with the data team. Lineage, quality, definitions, access and evidence are five of the [six signals](/readiness) that decide whether data is ready for AI at all. A pipeline estate built on [one metadata-driven pattern](/notes/metadata-driven-pipelines) logs every load the same way, which is most of what Article 10 asks you to show. Governance done this way is not a separate programme. It is the same work that makes AI reliable, with the records kept.

## Will the evidence still exist when someone asks?

The quietest risk in all of this is retention. An authority asks about a decision months or years after it was made. Whether the evidence still exists depends on settings most teams have never looked at.

Platform defaults vary. Databricks keeps its audit and lineage system tables for 395 days free by default, and an account admin can set anything from 30 to 3,650 days ([Microsoft Learn, System tables](https://learn.microsoft.com/en-us/azure/databricks/admin/system-tables/)). Microsoft Purview Audit Standard, which records Fabric and Microsoft 365 activity, keeps records for 180 days by default, a few days short of six months; keeping them for up to ten years needs an add-on licence ([Microsoft Learn, Audit retention](https://learn.microsoft.com/en-us/purview/audit-log-retention-policies)). Your own decision logs keep whatever someone set when the table was created, which is often nothing deliberate.

<div data-fig="retention-clock"></div>

Set retention in code, per store, with the reason written next to it: six months is the Act's floor for logs, the system's purpose may demand longer, and sector rules such as financial services record-keeping often do. For the documentation, seal an evidence pack at every release and keep it for ten years in storage that cannot be edited.

## What does getting this wrong cost?

Under Article 99, breaching the obligations of providers (Article 16) or deployers (Article 26) can bring fines of up to €15 million or 3% of worldwide annual turnover, whichever is higher. For SMEs it is whichever is lower. Supplying incorrect or misleading information to an authority carries up to €7.5 million or 1% ([AI Act Service Desk, Article 99](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99)).

The fine is not the only cost, and for most firms it is not the largest. Where formal non-compliance persists, such as technical documentation that was never drawn up, a market surveillance authority can restrict or prohibit the system, or have it withdrawn from the market ([AI Act Service Desk, Article 83](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-83)). For a credit or hiring system that sits in the middle of a revenue process, that is the number a CFO should model. The engineering to avoid it is a few months of platform work, most of which also makes the system better.

## What should the next 12 months look like?

There are 354 days from the date of this essay to 2 December 2027. A sensible plan uses them in four quarters.

1. **Q1 2027: inventory and classify.** List every AI system, bought or built, that scores, ranks or decides about people. Classify each, record your role, and write down the Article 6 assessment for any system you judge not high-risk. Give each high-risk system a named owner.
2. **Q2 2027: lineage and access.** Bring each high-risk system's training and input data into the catalogue. Test that lineage reaches the sources, and enforce access in the catalogue, not in documents.
3. **Q3 2027: logs and retention.** Add append-only decision logs with model version and reviewer, and set retention for every store in code.
4. **Q4 2027: documentation and a dry run.** Generate datasheets from metadata, seal the first evidence pack, and ask someone outside the team to play the authority with the three questions in Figure 4. Fix what they cannot answer before December.

If you run agents over enterprise data, the same records answer a related question: what did the agent see, and was it allowed to? I cover that in [Agents don't fail on reasoning. They fail on context](/notes/agents-fail-on-context).

## The decision

Before the end of the first quarter of 2027, list every AI system that scores, ranks or decides about people, classify each one, and give each high-risk system an owner and a dated plan for lineage, logs, retention and documentation.

Ask your head of data one question this week: if an authority asked us tomorrow which data trained our credit or screening model, and who could change it, how long would the answer take? If the answer is measured in weeks, the evidence does not exist yet. You have until 2 December 2027 to build it.

*This essay explains the regulation for planning purposes. It is not legal advice; confirm your classification and obligations with counsel.*
