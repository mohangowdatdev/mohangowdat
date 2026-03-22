import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface HistoryEntry {
  type: "input" | "output" | "error" | "system" | "ascii";
  content: string;
}

const ASCII_BANNER = `  ┌─────────────────────────────────┐
  │  mohan@portfolio ~ $           │
  │  Senior Data Engineer          │
  │  AI Systems · Open Source      │
  └─────────────────────────────────┘`;

const COMMANDS: Record<string, () => string> = {
  help: () => `Available commands:

  about        → Who I am
  skills       → Technical stack & expertise
  experience   → Work history
  projects     → Featured builds & systems
  philosophy   → How I think about engineering
  stack        → Current tech stack breakdown
  contact      → How to reach me
  links        → GitHub, LinkedIn, Blog
  clear        → Clear the terminal
  whoami       → Current user info
  uptime       → How long I've been engineering
  fortune      → Random engineering wisdom
  neofetch     → System info, hacker style`,

  about: () => `
┌─ ABOUT ──────────────────────────────┐
│                                      │
│  Mohan Gowda T.                      │
│  Senior Data Engineer @ Sail Analytics│
│  Bangalore, India                    │
│                                      │
│  Building enterprise-scale data      │
│  platforms on Azure. Leading a team  │
│  of 5 engineers. Processing 80M+    │
│  rows per ETL cycle across 15+      │
│  operating companies in EMEA.       │
│                                      │
│  Systems-first thinker who stays    │
│  hands-on with the craft.           │
│                                      │
└──────────────────────────────────────┘`,

  skills: () => `
  ╔══ CORE SKILLS ═══════════════════╗
  ║                                  ║
  ║  Data Platforms      █████████ 9 ║
  ║  Azure Ecosystem     █████████ 9 ║
  ║  Pipeline Design     ████████░ 8 ║
  ║  AI/LLM Systems      ███████░░ 7 ║
  ║  Team Leadership     ████████░ 8 ║
  ║  DevOps & Terraform  ████████░ 8 ║
  ║  System Design       █████████ 9 ║
  ║  Stream Processing   ██████░░░ 6 ║
  ║                                  ║
  ╚══════════════════════════════════╝`,

  experience: () => `
  ┌─ EXPERIENCE ─────────────────────────┐
  │                                      │
  │  ▸ Senior Data Engineer              │
  │    Sail Analytics · Feb 2026-Present │
  │    Team lead (5 engineers), EMEA     │
  │    data platform, 9 env CI/CD       │
  │                                      │
  │  ▸ Data Engineer                     │
  │    Sail Analytics · Dec 2024-Feb 2026│
  │    450+ tables daily, 30+ ADF       │
  │    pipelines, Databricks transforms  │
  │                                      │
  │  ▸ Data Engineering Intern           │
  │    Sail Analytics · Aug-Dec 2024     │
  │    Solo EDM pilot that triggered     │
  │    full EMEA programme rollout       │
  │                                      │
  └──────────────────────────────────────┘`,

  projects: () => `
  ┌─ FEATURED SYSTEMS ───────────────────┐
  │                                      │
  │  ◆ VMS (Enterprise Flagship)         │
  │    Schema-agnostic multi-ERP data    │
  │    platform. 80M+ rows, 15+ opcos   │
  │                                      │
  │  ◆ PipelineIQ                        │
  │    AI-powered pipeline observability  │
  │    LangChain + GPT-4o log analysis   │
  │                                      │
  │  ◆ QueryMind                         │
  │    NL-to-SQL agent. 10x improvement  │
  │    in query validity over baseline   │
  │                                      │
  │  ◆ StreamSentinel                    │
  │    Real-time CDC streaming + AI      │
  │    quality monitoring platform       │
  │                                      │
  │  → Type 'links' for repositories    │
  └──────────────────────────────────────┘`,

  philosophy: () => `
  "Simple, boring, and correct beats
   clever but fragile — every time."

  ┌─ PRINCIPLES ─────────────────────────┐
  │                                      │
  │  01  End-to-end ownership            │
  │  02  Clear abstractions              │
  │  03  Reliability & observability     │
  │  04  Systems that age gracefully     │
  │  05  AI is a systems problem first   │
  │                                      │
  └──────────────────────────────────────┘`,

  stack: () => `
  ┌─ TECH STACK ─────────────────────────┐
  │                                      │
  │  Cloud     Azure · AWS · GCP         │
  │  Data      ADF · Databricks · Spark  │
  │  Lake      Delta Lake · Synapse      │
  │  IaC       Terraform · DevOps        │
  │  Lang      Python · SQL · PySpark    │
  │  AI        LangChain · GPT-4o · RAG  │
  │  Stream    Kafka · Flink · Debezium  │
  │  Tools     dbt · Airflow · Docker    │
  │                                      │
  └──────────────────────────────────────┘`,

  contact: () => `
  ┌─ CONTACT ────────────────────────────┐
  │                                      │
  │  📧  hello@mohangowdat.com           │
  │  🔗  linkedin.com/in/mohangowdat    │
  │  💻  github.com/mohangowdatdev      │
  │  🌐  mohangowdat.com                │
  │                                      │
  │  Open to collaboration, freelance,   │
  │  and contribution opportunities.     │
  │                                      │
  └──────────────────────────────────────┘`,

  links: () => `
  GitHub   → github.com/mohangowdatdev
  LinkedIn → linkedin.com/in/mohangowdat
  Site     → mohangowdat.com
  Email    → hello@mohangowdat.com`,

  whoami: () => `visitor@mohan-portfolio — guest session
  Access level: read-only
  Hint: you already have all the access you need ;)`,

  uptime: () => {
    const start = new Date("2024-08-01");
    const now = new Date();
    const diff = now.getTime() - start.getTime();
    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
    const years = Math.floor(months / 12);
    const rem = months % 12;
    return `  Engineering uptime: ${years > 0 ? years + ' year' + (years > 1 ? 's' : '') + ', ' : ''}${rem} months
  Promotion velocity: Intern → DE → Senior DE in 1.5 years
  Status: operational ✓
  100% salary hike in year 1 for exceptional performance`;
  },

  fortune: () => {
    const fortunes = [
      '"The best systems are the ones nobody notices." — Unknown',
      '"Make it work, make it right, make it fast." — Kent Beck',
      '"Premature optimization is the root of all evil." — Knuth',
      '"A system is only as good as its failure modes." — Me',
      '"Observability isn\'t optional, it\'s oxygen." — Also me',
      '"Ship boring software. Save excitement for the architecture." — Wisdom',
      '"If you can\'t explain it simply, you don\'t understand it." — Einstein',
      '"Data is the new oil, but pipelines are the refinery." — Industry',
    ];
    return `\n  🎯 ${fortunes[Math.floor(Math.random() * fortunes.length)]}`;
  },

  neofetch: () => `
  ╭──────────────────────────────╮
  │     ╱╲      mohan@portfolio  │
  │    ╱  ╲     ──────────────── │
  │   ╱    ╲    OS: Engineering  │
  │  ╱──────╲   Shell: zsh 5.9  │
  │ ╱        ╲  WM: systems     │
  │╱──────────╲ Theme: dark     │
  │            │ Terminal: v1.0  │
  │  ▓▓▓▓▓▓▓  │ CPU: caffeine   │
  │            │ Uptime: 4+ yrs │
  ╰──────────────────────────────╯
   ████████████████████████████`,
};

const INITIAL_HISTORY: HistoryEntry[] = [
  { type: "ascii", content: ASCII_BANNER },
  { type: "system", content: '  Welcome. Type /help to explore. Tab to autocomplete.' },
];

export const HeroTerminal = () => {
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const commandNames = Object.keys(COMMANDS);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [history]);

  const executeCommand = useCallback((raw: string) => {
    const cmd = raw.replace(/^\//, "").trim().toLowerCase();
    
    setHistory((prev) => [...prev, { type: "input", content: raw }]);
    setSuggestions([]);

    if (!cmd) return;

    if (cmd === "clear") {
      setHistory(INITIAL_HISTORY);
      return;
    }

    const handler = COMMANDS[cmd];
    if (handler) {
      setHistory((prev) => [...prev, { type: "output", content: handler() }]);
    } else {
      const close = commandNames.filter((c) => c.startsWith(cmd.slice(0, 2)));
      setHistory((prev) => [
        ...prev,
        {
          type: "error",
          content: `  command not found: ${cmd}${close.length ? `\n  Did you mean: ${close.join(", ")}?` : ""}\n  Type /help for available commands.`,
        },
      ]);
    }

    setCmdHistory((prev) => [raw, ...prev]);
    setCmdHistoryIdx(-1);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.replace(/^\//, "").toLowerCase();
      const matches = commandNames.filter((c) => c.startsWith(partial));
      if (matches.length === 1) {
        setInput(matches[0]);
        setSuggestions([]);
      } else if (matches.length > 1) {
        setSuggestions(matches);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const next = Math.min(cmdHistoryIdx + 1, cmdHistory.length - 1);
        setCmdHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdHistoryIdx > 0) {
        const next = cmdHistoryIdx - 1;
        setCmdHistoryIdx(next);
        setInput(cmdHistory[next]);
      } else {
        setCmdHistoryIdx(-1);
        setInput("");
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    const partial = e.target.value.replace(/^\//, "").toLowerCase();
    if (partial.length > 0) {
      setSuggestions(commandNames.filter((c) => c.startsWith(partial)).slice(0, 4));
    } else {
      setSuggestions([]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="w-full h-full flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal window */}
      <div className="flex flex-col h-full rounded-xl border border-border/60 overflow-hidden bg-terminal shadow-[0_0_60px_-15px_hsl(var(--primary)/0.15)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/40 bg-terminal-bar">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-dot-red" />
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-dot-yellow" />
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-dot-green" />
          </div>
          <span className="text-[10px] font-mono text-muted-foreground/60 ml-2 tracking-wider uppercase">
            mohan@portfolio — zsh
          </span>
          <div className="ml-auto flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse" />
            <span className="text-[9px] font-mono text-primary/60">live</span>
          </div>
        </div>

        {/* Terminal body */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden p-4 font-mono text-[11px] leading-relaxed scrollbar-hide"
          style={{ minHeight: 0 }}
        >
          {history.map((entry, i) => (
            <div key={i} className="mb-1">
              {entry.type === "input" ? (
                <div className="flex gap-2">
                  <span className="text-primary shrink-0">❯</span>
                  <span className="text-foreground/90">{entry.content}</span>
                </div>
              ) : entry.type === "error" ? (
                <pre className="text-destructive/80 whitespace-pre-wrap">{entry.content}</pre>
              ) : entry.type === "ascii" ? (
                <pre className="text-primary/70 whitespace-pre">{entry.content}</pre>
              ) : entry.type === "system" ? (
                <pre className="text-muted-foreground/70 whitespace-pre-wrap">{entry.content}</pre>
              ) : (
                <pre className="text-foreground/80 whitespace-pre-wrap">{entry.content}</pre>
              )}
            </div>
          ))}

          {/* Autocomplete suggestions */}
          {suggestions.length > 1 && (
            <div className="flex gap-2 mb-1 flex-wrap">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => { setInput(s); setSuggestions([]); inputRef.current?.focus(); }}
                  className="text-[10px] px-2 py-0.5 rounded border border-primary/20 text-primary/70 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input line */}
          <div className="flex items-center gap-2">
            <span className="text-primary shrink-0">❯</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-foreground/90 caret-primary placeholder:text-muted-foreground/30 font-mono text-[11px]"
              placeholder="type a command..."
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
