import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { CyberBackground } from "@/components/CyberBackground";
import { SEOHead } from "@/components/SEOHead";
import { Section, SectionHeader } from "@/components/Section";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag, ChevronRight } from "lucide-react";

/* ═══════════════════════════════════════════════════
   BLOG — Long-form thinking on systems & data
   ═══════════════════════════════════════════════════ */

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tag: string;
  excerpt: string;
  content: string;
}

const POSTS: BlogPost[] = [
  {
    slug: "why-metadata-driven-etl",
    title: "Why Metadata-Driven ETL is the Only ETL That Scales",
    date: "Feb 8, 2026",
    readTime: "6 min",
    tag: "Data Engineering",
    excerpt: "Most ETL pipelines are born as scripts and die as incidents. Here's why parameterizing everything through metadata tables changed how my team ships.",
    content: `Most ETL pipelines start the same way: someone writes a script. It works. It gets scheduled. Then someone asks for another pipeline, and another. Within six months, you have forty scripts with slightly different patterns, zero observability, and a Slack channel called #pipeline-fires.

I've lived this. And the solution wasn't a better framework or a fancier orchestrator — it was **metadata**.

## The Problem with Pipeline-Per-Table

When every source-to-target mapping has its own pipeline definition, you're not building a platform — you're building a graveyard of snowflakes. Every pipeline is a special case. Every change is a diff across dozens of files. Every new engineer spends their first two weeks asking "why does this one do it differently?"

## Enter Metadata Tables

The idea is simple but powerful: instead of encoding pipeline logic in code, encode it in data. A metadata table might look like this:

- **Source system**, **schema**, **table name**
- **Load type** (full vs incremental)
- **Watermark column** (for incremental loads)
- **Target schema** and **table**
- **Active flag**, **schedule group**, **priority**

Now your pipeline code becomes generic. One pipeline template reads the metadata table, iterates over active entries, and executes the appropriate load pattern. Adding a new table to your pipeline? Insert a row. Changing load strategy? Update a column.

## What We Built

At Inclined Plane, our orchestration layer runs on **40+ metadata tables**. These aren't just source-target mappings — they encode transformation rules, dependency chains, SLA thresholds, retry policies, and notification preferences. The ADF pipelines themselves are parameterized shells. The *intelligence* lives in the data.

This means:
- **Onboarding a new operating company** takes hours, not weeks
- **Debugging** is a SQL query, not a code dive
- **Auditing** is built-in — every execution logs back to the metadata layer

## The Tradeoff

Metadata-driven systems have a learning curve. The abstraction can feel opaque to new engineers. You need good documentation, clear naming conventions, and ideally a lightweight admin interface. But these are solvable problems. The alternative — maintaining 30+ bespoke pipelines — isn't.

## The Takeaway

If your ETL system requires a code change to add a new table, you're doing it wrong. Metadata-driven ETL isn't clever engineering — it's the only approach I've seen that scales without scaling headcount linearly.

Build the machine that builds the pipelines. Then let the machine do the work.`,
  },
  {
    slug: "kafka-not-just-messaging",
    title: "Kafka Isn't Just Messaging — It's Your System's Nervous System",
    date: "Feb 22, 2026",
    readTime: "8 min",
    tag: "Streaming",
    excerpt: "After building event-driven architectures with Kafka at scale, I've learned that treating it as 'just a message bus' is the most expensive mistake teams make.",
    content: `Every team I've seen adopt Kafka goes through the same arc: they start using it as a message queue, realize it's something far more powerful, and then spend six months refactoring to actually use it properly.

I want to save you those six months.

## The Message Queue Trap

When you first adopt Kafka, it looks like a message queue with extra steps. You publish messages, consumers read them, life is good. But if that's all you're doing, you're using a Formula 1 car to do grocery runs.

Kafka isn't a queue. It's a **distributed, append-only commit log**. That distinction matters because it changes how you think about data flow in your entire system.

## Kafka as the Source of Truth

The most powerful pattern I've used with Kafka is treating it as the **canonical event stream** for your system. Every state change — a new order, a status update, a user action — gets published to Kafka first. Downstream systems (databases, caches, search indices, analytics) are all *derived views* of that stream.

This is the essence of the "turning the database inside out" pattern that Martin Kleppmann describes, and it fundamentally changes your architecture:

- **Replay**: Need to rebuild a downstream system? Replay the topic from the beginning
- **Decoupling**: Producers don't know or care about consumers
- **Audit trail**: The log *is* the audit trail
- **Time travel**: With log compaction, you can reconstruct state at any point

## KRaft and the ZooKeeper Sunset

Kafka 4.0 finally drops ZooKeeper entirely. This isn't just a operational simplification — it changes the deployment story. KRaft mode means Kafka manages its own metadata, reducing the operational surface area significantly. For teams running Kafka on Kubernetes (which you should be evaluating), this is a massive win.

## Schema Registry: The Unsung Hero

If you're running Kafka without a Schema Registry, you're building on sand. Schemas are contracts between producers and consumers. Without them, you're one bad deploy away from breaking every downstream system simultaneously.

We enforce Avro schemas with backward compatibility checks in CI. It adds friction to the publish step, but it eliminates an entire class of production incidents.

## The Pattern That Changed How I Think

The pattern that fundamentally shifted my mental model was **event sourcing with Kafka + materialized views**. Instead of CRUD operations against a database, you publish events and let consumers materialize whatever view they need. Your "database" becomes a projection of your event stream.

This isn't appropriate for every system. But for data platforms where audit trails, replayability, and loose coupling matter? It's the architecture I reach for first.

## Kafka Isn't Optional Anymore

If you're building data systems in 2026 and you're not thinking in events, you're building for the last decade. Kafka isn't the only option (Pulsar, Redpanda, and even managed services like Kinesis have their place), but the *pattern* of event-driven architecture is no longer optional. It's table stakes.

Learn the log. Think in streams. Build for replay.`,
  },
  {
    slug: "containers-changed-how-i-think",
    title: "Containers Changed How I Think About Reliability",
    date: "Mar 5, 2026",
    readTime: "5 min",
    tag: "DevOps",
    excerpt: "Docker and Kubernetes didn't just change deployment — they changed how I reason about failure modes, blast radius, and system boundaries.",
    content: `Before containers, my mental model of "deploying software" was: SSH into a server, pull the latest code, restart the service, and pray. The server was a pet — named, configured by hand, irreplaceable.

Containers broke that mental model, and I'm grateful.

## From Pets to Cattle

The "pets vs cattle" metaphor is overused but accurate. When your deployment unit is a container, the server stops mattering. What matters is the *specification*: the image, the resource limits, the health checks, the restart policy.

This shift changed how I think about reliability in three specific ways.

## 1. Blast Radius Becomes Containable

When a process runs directly on a VM, a memory leak can take down everything else on that machine. In a containerized world, resource limits are first-class citizens. A runaway container gets OOM-killed. Other containers keep running.

This seems small, but it fundamentally changes your failure analysis. Instead of asking "what else was running on that server?", you ask "what were the resource limits on that container?" The scope of investigation shrinks dramatically.

## 2. Reproducibility Becomes Default

"Works on my machine" dies when the machine *is* the artifact. A Docker image pins the OS, the runtime, the dependencies, the configuration. If it works in CI, it works in production. If it doesn't, the diff is in the environment variables or the infrastructure — not the code.

This has made debugging production issues measurably faster on my team. When someone reports an issue, the first question is no longer "what version are you running?" — it's "what's the image tag?"

## 3. You Start Thinking in Boundaries

Kubernetes forces you to think about system boundaries explicitly. What's a service? What's a deployment? How do services discover each other? What happens when a pod dies?

These aren't just infrastructure questions — they're **design questions**. Container orchestration made me a better system designer because it forced me to make boundaries explicit that I'd previously left implicit.

## The Kubernetes Tax

I won't pretend Kubernetes is simple. It has a steep learning curve, and for small teams, it can feel like overkill. But the *mental models* it teaches — declarative state, reconciliation loops, health-based scheduling — are valuable even if you never touch kubectl.

If you're a data engineer and you think containers aren't your problem, think again. Every modern data platform (Databricks, Airflow, Spark on K8s, Flink) runs on containers under the hood. Understanding the abstraction layer below your tools makes you a better engineer.

## The Takeaway

Containers didn't just change how I deploy software. They changed how I *think* about software. Smaller blast radius, reproducible environments, explicit boundaries. These principles apply whether you're running a single Docker container or managing a fleet on Kubernetes.

The abstraction is worth learning. Not because it's trendy, but because it makes you reason about failure more precisely.`,
  },
  {
    slug: "databricks-vs-synapse-honest-take",
    title: "Databricks vs Synapse: An Honest Take from Someone Who Uses Both",
    date: "Mar 18, 2026",
    readTime: "10 min",
    tag: "Cloud",
    excerpt: "I run production workloads on both platforms. Here's what the marketing pages won't tell you about cost, DX, and where each one actually shines.",
    content: `I've been running production workloads on both Databricks and Azure Synapse for over a year. Not in a proof-of-concept, not in a sandbox — in production, with SLAs, with real data, with real engineers maintaining them daily.

Here's my honest assessment.

## Synapse Serverless: The Unsung Cost Champion

Let's start with the underdog. Synapse Serverless SQL Pools don't get much love in the data engineering community, but for specific use cases, they're exceptional:

- **Cost**: You pay per TB scanned. For ad-hoc queries and reporting layers over Parquet/Delta files in ADLS, this is incredibly cost-effective
- **Integration**: Native Azure AD auth, seamless ADLS connectivity, Power BI DirectQuery support
- **Simplicity**: No cluster management, no warm-up time, no idle costs

Where Synapse struggles:
- **Complex transforms**: T-SQL has limits. Window functions, recursive CTEs, and complex business logic get painful
- **Ecosystem**: The community is smaller. Fewer blog posts, fewer Stack Overflow answers, fewer open-source integrations
- **Developer experience**: The Synapse Studio IDE is functional but not delightful. Compared to Databricks notebooks, it feels a generation behind

## Databricks: The Powerhouse with a Price Tag

Databricks is, objectively, the more capable platform. Unity Catalog, Delta Live Tables, MLflow integration, collaborative notebooks — the feature set is comprehensive.

Where Databricks shines:
- **Spark at scale**: When you need distributed compute for heavy transformations, Databricks is best-in-class
- **Unity Catalog**: Centralized governance across data, ML models, and functions. This is a game-changer for organizations with multiple teams
- **Developer experience**: The notebook experience is excellent. Auto-completion, inline documentation, Git integration, cluster management — it all works well
- **Delta Lake**: ACID transactions on data lakes, time travel, schema evolution. The Delta format has become the standard for a reason

Where Databricks struggles:
- **Cost**: DBU pricing adds up fast, especially with always-on clusters. Interactive clusters for development can burn budget quickly
- **Complexity**: With great power comes great configuration. Cluster policies, autoscaling rules, spot instance strategies — there's a lot to manage
- **Azure integration**: While it works on Azure, the integration isn't as seamless as native Azure services. You're managing two control planes

## My Take: Use Both

Here's the nuance that vendor marketing won't tell you: **the best architecture often uses both**.

In our platform:
- **Synapse Serverless** handles the reporting and analytics layer — Power BI queries, ad-hoc analysis, and cost-effective data serving
- **Databricks** handles heavy transformations, complex business logic, and ML workloads where Spark's distributed compute is necessary
- **ADF** orchestrates everything, reading from metadata tables to determine which engine handles which workload

This isn't a compromise — it's optimization. You use each tool where it's strongest and let orchestration handle the glue.

## The Real Question

The Databricks vs Synapse debate is the wrong question. The right question is: **what does your workload look like?**

If you're doing heavy Spark transformations with complex logic and need a first-class notebook experience, Databricks wins. If you're serving queries over organized Delta/Parquet files and cost matters, Synapse Serverless wins. If you're doing both (and most real platforms are), architect for both.

The best engineers I know aren't loyal to platforms. They're loyal to outcomes.`,
  },
];

/* ─── Blog List Page ─────────────────────────── */

const BlogList = () => (
  <>
    <SEOHead title="Blog — Mohan Gowda T." description="Thoughts on data engineering, systems design, AI, and the craft of building reliable software." path="/blog" />

    <section className="relative pt-32 pb-8 overflow-hidden">
      <CyberBackground variant="hero" />
      <div className="section-container relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-primary mb-4">
            <span className="w-8 h-[1px] bg-gradient-to-r from-primary to-transparent" />
            Writing
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-foreground mb-4">Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Thinking out loud about systems, data engineering, and the craft of building software that lasts.
          </p>
        </motion.div>
      </div>
    </section>

    <Section>
      <div className="space-y-6">
        {POSTS.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <Link
              to={`/blog/${post.slug}`}
              className="glass-panel rounded-xl p-6 md:p-8 group hover:border-primary/20 transition-all block"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary">{post.tag}</span>
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>
                  <h2 className="font-display text-xl md:text-2xl font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="flex items-center gap-1 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity shrink-0 md:mt-8">
                  Read <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  </>
);

/* ─── Blog Post Page ─────────────────────────── */

const BlogPostPage = ({ slug }: { slug: string }) => {
  const post = POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <Section>
        <div className="text-center py-20">
          <h1 className="font-display text-3xl text-foreground mb-4">Post not found</h1>
          <Link to="/blog" className="text-primary hover:underline">← Back to blog</Link>
        </div>
      </Section>
    );
  }

  // Find prev/next
  const idx = POSTS.findIndex(p => p.slug === slug);
  const prev = idx > 0 ? POSTS[idx - 1] : null;
  const next = idx < POSTS.length - 1 ? POSTS[idx + 1] : null;

  // Simple markdown-ish rendering
  const renderContent = (content: string) => {
    return content.split('\n\n').map((block, i) => {
      if (block.startsWith('## ')) {
        return (
          <motion.h2
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-xl md:text-2xl text-foreground mt-10 mb-4"
          >
            {block.replace('## ', '')}
          </motion.h2>
        );
      }

      if (block.startsWith('- **')) {
        const items = block.split('\n').filter(l => l.startsWith('- '));
        return (
          <ul key={i} className="space-y-2 my-4">
            {items.map((item, j) => {
              const text = item.replace(/^- /, '');
              const parts = text.split(/(\*\*[^*]+\*\*)/g);
              return (
                <motion.li
                  key={j}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: j * 0.05 }}
                  className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span>
                    {parts.map((part, k) =>
                      part.startsWith('**') ? (
                        <strong key={k} className="text-foreground font-medium">{part.replace(/\*\*/g, '')}</strong>
                      ) : part
                    )}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        );
      }

      // Regular paragraph with bold support
      const parts = block.split(/(\*\*[^*]+\*\*)/g);
      return (
        <motion.p
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted-foreground leading-relaxed mb-4 text-[15px]"
        >
          {parts.map((part, k) =>
            part.startsWith('**') ? (
              <strong key={k} className="text-foreground font-medium">{part.replace(/\*\*/g, '')}</strong>
            ) : part
          )}
        </motion.p>
      );
    });
  };

  return (
    <>
      <SEOHead title={`${post.title} — Mohan Gowda T.`} description={post.excerpt} path={`/blog/${post.slug}`} />

      <section className="relative pt-32 pb-8 overflow-hidden">
        <CyberBackground variant="section" />
        <div className="section-container max-w-3xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mb-8">
              <ArrowLeft className="w-4 h-4" /> All posts
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary">{post.tag}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="w-3 h-3" /> {post.date}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="w-3 h-3" /> {post.readTime}</span>
            </div>

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="h-px bg-gradient-to-r from-primary via-secondary to-transparent mb-8" />
          </motion.div>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-container max-w-3xl">
          <article className="prose-custom">
            {renderContent(post.content)}
          </article>

          {/* Prev/Next navigation */}
          <div className="mt-16 pt-8 border-t border-border/30 grid grid-cols-1 md:grid-cols-2 gap-4">
            {prev && (
              <Link to={`/blog/${prev.slug}`} className="glass-panel rounded-xl p-4 group hover:border-primary/20 transition-all">
                <span className="text-[10px] text-muted-foreground/50 uppercase tracking-wider">Previous</span>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors mt-1 leading-snug">{prev.title}</p>
              </Link>
            )}
            {next && (
              <Link to={`/blog/${next.slug}`} className={`glass-panel rounded-xl p-4 group hover:border-primary/20 transition-all ${!prev ? 'md:col-start-2' : ''}`}>
                <span className="text-[10px] text-muted-foreground/50 uppercase tracking-wider">Next</span>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors mt-1 leading-snug">{next.title}</p>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

/* ─── Blog Router ─────────────────────────────── */

const Blog = () => {
  const { slug } = useParams();
  if (slug) return <BlogPostPage slug={slug} />;
  return <BlogList />;
};

export default Blog;
