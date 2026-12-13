---
title: "Agents don't fail on reasoning. They fail on context."
description: "When an AI agent gets enterprise data wrong, its logic is usually sound. Its inputs are ambiguous. What a context layer fixes, and how agents should reach data."
published: 2026-12-13
reviewed: 2026-12-13
cluster: "Context layers"
thesis: 5
summary: "When an AI agent gives a wrong answer on enterprise data, the reasoning is usually sound. What fails is the context it reasons over: four tables that look alike, a customer who is not the same customer in two systems, a metric with three definitions, data nobody has marked as stale, and access granted to a service account instead of the person asking. Better models do not fix this, because the missing facts were never written down. Build a context layer before you scale agents: governed definitions and entities, freshness and lineage, access the agent inherits from the person asking, a narrow interface and a test set of real questions."
decision: "Before any agent touches production data, require that it reaches that data only through a governed interface that runs as the person asking, and that it passes a written test set of real questions."
keyTakeaways:
  - "Watch an agent fail on enterprise data and the logic is usually fine. The inputs are ambiguous, and the agent resolves ambiguity by guessing."
  - "On Spider 2.0, a benchmark built from real enterprise databases, an o1-preview agent solved 21.3% of tasks, against 91.2% on the tidier Spider 1.0."
  - "Agents chain steps, so small gaps compound: six steps that are each right 95% of the time give a chain that is right about 74% of the time."
  - "Six kinds of context close most of the gap: definitions, entities, freshness and lineage, access, a narrow interface and a test set."
  - "Give agents a governed interface that runs as the person asking, never a service account on raw tables. MCP is the plumbing, not the governance."
sources:
  - label: "Gartner predicts over 40% of agentic AI projects will be cancelled by end of 2027"
    publisher: "Gartner"
    date: "Jun 2025"
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
  - label: "Gartner says lack of semantics causes inaccurate AI agents and wasted spending"
    publisher: "Gartner"
    date: "May 2026"
    url: "https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending"
  - label: "Spider 2.0: evaluating language models on real-world enterprise text-to-SQL workflows"
    publisher: "Lei et al. (ICLR 2025, arXiv)"
    date: "Mar 2025"
    url: "https://arxiv.org/abs/2411.07763"
  - label: "Spider 2.0 leaderboard"
    publisher: "XLANG Lab"
    date: "Dec 2026"
    url: "https://spider2-sql.github.io/"
  - label: "A benchmark to understand the role of knowledge graphs on large language model's accuracy for question answering on enterprise SQL databases"
    publisher: "Sequeda, Allemang and Jacob (arXiv)"
    date: "Nov 2023"
    url: "https://arxiv.org/abs/2311.07509"
  - label: "Semantic Layer vs. Text-to-SQL: 2026 benchmark update"
    publisher: "dbt Labs"
    date: "Apr 2026"
    url: "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026"
  - label: "Effective context engineering for AI agents"
    publisher: "Anthropic"
    date: "Sep 2025"
    url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
  - label: "LLM06:2025 Excessive agency"
    publisher: "OWASP GenAI Security Project"
    date: "2025"
    url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
  - label: "Security best practices, Model Context Protocol specification 2025-11-25"
    publisher: "Model Context Protocol"
    date: "Nov 2025"
    url: "https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices"
---

An agent is asked a plain question by a finance lead: what was gross margin in DACH last quarter? It makes a sensible plan. It searches the catalogue, inspects a table, writes a clean join, runs the query and replies in one confident sentence. The number is wrong by more than three points.

Read the trace afterwards and every step is defensible. The plan was right. The SQL was valid. The arithmetic was correct. What went wrong was everything the agent had to work with: four tables that looked like gross margin, a region that exists in people's heads but not in the data, a customer who is not the same customer in two systems, and a table that stopped refreshing six weeks ago without telling anyone.

That is the usual shape of an agent failure on enterprise data. Not bad reasoning. Ambiguous context, resolved by guessing.

## What does an agent failure on enterprise data look like?

Step through it below. The question, the model and the plan are the same in both runs. Only the estate underneath changes.

<div data-fig="agent-trace"></div>

Two things stand out in the first run. The first is that the reasoning lane stays blue all the way through. There is no step where a better model would obviously have done better, because at each step the agent picked the most plausible option from what it could see. The second is that the failure is silent. The answer arrives in the same fluent sentence as a correct one, with no definition, no source and no date. Nobody reading it knows to doubt it.

The second run does not use a cleverer agent. It uses one that can ask better questions of the estate: which margin is the governed one, what DACH means, when the data last refreshed, and whether this person may see it. Each of those answers had to exist somewhere before the agent could use it.

Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, citing escalating costs, unclear business value and inadequate risk controls ([Gartner, Jun 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). In May 2026 it was more specific about the cause. "Agentic AI outcomes depend on context including semantic representations of data," said Rita Sallam, a distinguished VP analyst, and Gartner advised data and analytics leaders to establish a context layer as a core component of their data infrastructure ([Gartner, May 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)).

## Why doesn't a better model fix it?

Because the missing facts were never written down. No model can infer that finance reports margin net of rebates, that DACH means billing entities rather than customer addresses, or that a table has been stale for six weeks. Those are decisions people made. If they are not recorded where the agent can read them, the agent fills the gap with the most plausible guess, and plausible is not the same as right.

The research shows the same pattern from the other direction. Spider 2.0 is a text-to-SQL benchmark built from 632 real enterprise workflows, on databases that often have over 1,000 columns and live in systems such as BigQuery and Snowflake. When it was published, an agent built on OpenAI's o1-preview solved 21.3% of its tasks, against 91.2% on the original Spider benchmark and 73.0% on BIRD ([Lei et al., Mar 2025](https://arxiv.org/abs/2411.07763)). Same model, same kind of task. The difference was how much the data looked like a real estate.

Then add meaning back. In 2023, GPT-4 answered 16% of business questions correctly when it queried an insurer's database directly, and 54% when the same questions went through a knowledge graph that recorded what the data meant ([Sequeda et al., Nov 2023](https://arxiv.org/abs/2311.07509)). dbt Labs re-ran that benchmark in 2026: Claude Sonnet 4.6 went from 64.5% on the raw tables to 98.2% through a semantic layer over modelled tables ([dbt Labs, Apr 2026](https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026)).

<div data-fig="agent-benchmarks"></div>

Agent systems have climbed the Spider 2.0 leaderboard since. The top entry on its Snowflake track scored 96.7% when I checked in December 2026 ([XLANG Lab, Dec 2026](https://spider2-sql.github.io/)). That is progress worth taking seriously, and it comes from purpose-built agent systems, not from a model dropped onto the tables. It also measures something narrower than your estate. A benchmark task has one agreed answer. Your estate has three definitions of margin and a finance director who knows which one counts. That knowledge does not appear in any schema until someone puts it there.

Gartner's own forecast puts a number on the prize: by 2027, organisations that prioritise semantics in AI-ready data will increase agentic AI accuracy by up to 80% and reduce costs by up to 60% ([Gartner, May 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)). Read "up to" as the ceiling, not the plan. The direction is the point.

## Why are agents less forgiving than dashboards or Copilot?

A dashboard shows a number to a person who can squint at it. Copilot answers a question and a person decides what to do. An agent acts. It takes the output of one step as the input to the next, and the last step might send an email, reorder stock or update a forecast. That changes the arithmetic of being nearly right.

If each step in a six-step chain is right 95% of the time, the whole chain is right about 74% of the time (0.95 to the power of six). At 90% per step it is about 53%. A small, tolerable ambiguity at each step becomes a coin toss at the end. Context is what moves the per-step number, and it moves every chain that runs through it.

More context is not the answer either. Anthropic's engineering team describes context as a finite resource with diminishing returns: as the number of tokens in the context window grows, a model's ability to recall information from it falls. They also put the tool problem plainly: "If a human engineer can't definitively say which tool should be used in a given situation, an AI agent can't be expected to do better" ([Anthropic, Sep 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)). Pasting a 1,000-column schema into the prompt does not give an agent context. It gives it a larger haystack. The job is to curate a small set of facts the agent can trust, and to let it fetch the rest when it needs them.

## What goes into a context layer?

A context layer sits between the estate and every agent, assistant and report that asks it questions. It is not a product you buy in one piece. It is six kinds of written-down knowledge, each with an owner.

1. **Definitions.** Every metric an agent may use has one written definition, a named owner and a version. The alternatives keep their own names, so "invoice margin" stops competing with "gross margin". I set out what this looks like in [What a semantic layer is, for people who sign budgets](/notes/what-a-semantic-layer-is).
2. **Entities.** Customer, product, region and month mean the same thing in every system, with the synonyms people actually use. "DACH" resolves to something.
3. **Freshness and lineage.** The agent can see when data last refreshed, whether its tests passed and where it came from, and can say so in its answer.
4. **Access.** The agent inherits the permissions of the person asking. It never sees more than they could.
5. **Interface.** A few narrow tools over governed metrics and entities, not open SQL over every table.
6. **Evaluation.** Twenty to fifty real questions with agreed answers, run before release and after every change to the model, the prompt or the data.

Switch the layers on below and watch which failures each one removes.

<div data-fig="agent-context-stack"></div>

No single layer fixes everything, and the last one is the one teams skip. Without a test set you cannot tell whether an agent is right or only sounds right, and you cannot tell whether next month's model upgrade made it better or quietly worse. The six layers map onto the six readiness signals the rest of this site uses; the [readiness check](/readiness) scores them in a few minutes.

## How should an agent reach your data?

This is the decision that most often gets made by default, by whoever builds the first prototype. The quick route is a service account with read access to the warehouse, and an agent that writes SQL against whatever it finds. It works in a demo. In production it means every person who talks to the agent has, in effect, the service account's access, and the audit log shows one identity for all of them.

The security community already has a name for this. OWASP lists excessive agency among the top risks for LLM applications, and traces it to three root causes: excessive functionality, excessive permissions and excessive autonomy. Its mitigations read like a context layer's access design: limit permissions to the minimum necessary, execute actions in the context of the specific user, and implement authorisation in downstream systems rather than relying on the model to decide what is allowed ([OWASP, 2025](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)).

The Model Context Protocol, the open standard many agent tools use to connect to data and other systems, says the same in its security guidance. An MCP server must not accept tokens that were not issued for it, and should use a progressive, least-privilege scope model rather than wildcard scopes such as full access ([Model Context Protocol, Nov 2025](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices)). Choose who is asking below and compare what each route lets them reach.

<div data-fig="agent-access"></div>

MCP is plumbing, not governance. An MCP server that exposes raw SQL on a service account makes the old risk easier to reach, not smaller. The value comes from what sits behind it: governed metrics, resolved entities and access rules that the warehouse enforces, whichever agent or person is asking.

## Where should the budget go?

The model is the most replaceable line in an agent project. It is rented, it improves every few months and every competitor can use the same one. The context layer is the opposite. It takes time to build, it belongs to you, and it is reused by every agent, every Copilot question and every report that comes after the first.

That changes how to fund it. Do not run a separate, open-ended context programme. Tie the first slice to one agent with a named use case, build the definitions, entities, access and tests that agent needs, and let the next use case extend it. The same argument runs through [Your AI project didn't stall at the model](/notes/your-ai-project-didnt-stall-at-the-model): fund the data work inside the AI budget, against something you want in production. Give the agent's running cost an owner from the first day too; [every AI dollar needs a cost owner](/notes/every-ai-dollar-needs-a-cost-owner).

If you fund one thing first, fund the test set, and write the release rule down before the first run. It turns "the agent seems good" into a number you can hold a release to.

<div data-fig="agent-test-set"></div>

## The decision

Before any agent touches production data, require that it reaches that data only through a governed interface that runs as the person asking, and that it passes a written test set of real questions.

Ask the team building your first agent two questions this week: whose credentials does it use, and how many tables can it see? If the answers are "a service account" and "all of them", the agent's accuracy is a matter of luck and its access is a matter of trust. Both are decisions you can still make on purpose.
