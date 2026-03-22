import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════════════
   HERO TERMINAL — Interactive portfolio CLI
   Features: Typewriter output, staged loading,
   virtual filesystem, 30+ commands
   ═══════════════════════════════════════════════════ */

interface HistoryEntry {
  id: number;
  type: "input" | "output" | "error" | "system" | "ascii" | "loading";
  content: string;
  animate?: "typewriter" | "fade" | "none";
  speed?: number; // ms per char for typewriter
}

let entryIdCounter = 0;
const nextId = () => ++entryIdCounter;

/* ─── Typewriter Component ────────────────────── */

const TypewriterText = ({
  text,
  speed = 8,
  onComplete,
  className,
}: {
  text: string;
  speed?: number;
  onComplete?: () => void;
  className?: string;
}) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (text.length === 0) { setDone(true); onComplete?.(); return; }
    let i = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
        onComplete?.();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <pre className={className} style={{ whiteSpace: "pre-wrap" }}>
      {displayed}
      {!done && <span className="inline-block w-[6px] h-[11px] bg-primary/80 animate-pulse ml-[1px] align-middle" />}
    </pre>
  );
};

/* ─── Loading Bar Component ───────────────────── */

const LoadingBar = ({
  label,
  duration = 1200,
  onComplete,
}: {
  label: string;
  duration?: number;
  onComplete?: () => void;
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = 20;
    const stepTime = duration / steps;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProgress(Math.min(step / steps, 1));
      if (step >= steps) {
        clearInterval(interval);
        onComplete?.();
      }
    }, stepTime);
    return () => clearInterval(interval);
  }, [duration]);

  const filled = Math.round(progress * 24);
  const bar = "█".repeat(filled) + "░".repeat(24 - filled);
  const pct = Math.round(progress * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="font-mono text-[11px]"
    >
      <span className="text-muted-foreground/60">  {label} </span>
      <span className="text-primary/80">[{bar}]</span>
      <span className="text-muted-foreground/50"> {pct}%</span>
      {pct === 100 && <span className="text-primary ml-1">✓</span>}
    </motion.div>
  );
};

/* ─── Spinner Component ───────────────────────── */

const Spinner = ({ label, duration = 1500, onComplete }: {
  label: string;
  duration?: number;
  onComplete?: () => void;
}) => {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  const [frame, setFrame] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const spinInterval = setInterval(() => {
      setFrame(f => (f + 1) % frames.length);
    }, 80);

    const timeout = setTimeout(() => {
      clearInterval(spinInterval);
      setDone(true);
      onComplete?.();
    }, duration);

    return () => { clearInterval(spinInterval); clearTimeout(timeout); };
  }, [duration]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="font-mono text-[11px]"
    >
      {done ? (
        <span className="text-primary">  ✓ {label}</span>
      ) : (
        <span className="text-primary/70">  {frames[frame]} {label}</span>
      )}
    </motion.div>
  );
};

const ASCII_BANNER = `  ┌─────────────────────────────────┐
  │  mohan@portfolio ~ $           │
  │  Lead Data Engineer            │
  │  AI Systems · Open Source      │
  └─────────────────────────────────┘`;

/* ─── Virtual Filesystem ──────────────────────── */

interface FSNode {
  type: 'dir' | 'file';
  children?: Record<string, FSNode>;
  content?: string;
}

const filesystem: FSNode = {
  type: 'dir',
  children: {
    'about': {
      type: 'dir',
      children: {
        'bio.txt': { type: 'file', content: `Name:     Mohan Gowda T.\nRole:     Lead Data Engineer @ Inclined Plane\nBase:     Bangalore, India 🇮🇳\nAge:      Early 20s\nVibe:     Systems-first, hands-on leader\n\n"I build things that don't break at 3am."` },
        'values.txt': { type: 'file', content: `01. Ship boring software. Save excitement for the architecture.\n02. End-to-end ownership > ticket-closing.\n03. Reliability is a feature, not a phase.\n04. AI is a systems problem first, a modeling problem second.\n05. If I can't explain it simply, I don't understand it yet.\n06. The best systems are invisible.\n07. Cleverness is cheap. Maintainability is priceless.` },
        'personality.txt': { type: 'file', content: `MBTI:        Probably INTJ (never tested, too busy building)\nCoffee:      Black, no sugar. Like my terminal.\nMusic:       Lo-fi when coding, metal when debugging\nPet peeve:   "It works on my machine"\nGuilty:      Refactoring code that doesn't need it... yet\nSuper power: Making complex systems feel simple\nWeakness:    Will yak-shave a build tool at 2am` },
        'daily.txt': { type: 'file', content: `┌─ A DAY IN MY LIFE ─────────────────┐\n│                                    │\n│ 06:30  Wake up, no alarm needed    │\n│ 07:00  Gym / Run (non-negotiable)  │\n│ 08:30  Deep work block begins      │\n│ 10:00  Team standup & reviews      │\n│ 11:00  Architecture & design work  │\n│ 13:00  Lunch + tech reading        │\n│ 14:00  Pipeline builds & debugging │\n│ 17:00  Code reviews & mentoring    │\n│ 18:30  Indie project time          │\n│ 21:00  Reading / Writing           │\n│ 23:00  Sleep (usually)             │\n│                                    │\n└────────────────────────────────────┘` },
      }
    },
    'projects': {
      type: 'dir',
      children: {
        'vms': {
          type: 'dir',
          children: {
            'README.md': { type: 'file', content: `# VMS: Visual Management System\n\nEnterprise-grade data unification platform.\n\nScale:    80M+ rows/cycle, 450+ tables, 15+ opcos\nStack:    ADF → Databricks → Synapse → Power BI\nCI/CD:    9 environments, full promotion gates\n\nThis is my magnum opus. Started as a solo intern,\nnow leading 5 engineers on a FTSE-listed rollout.\n\nStatus: Production ✅` },
            'architecture.txt': { type: 'file', content: `┌──── MEDALLION ARCHITECTURE ────┐\n│                                │\n│  Bronze (Raw)                  │\n│    ↓  Schema-agnostic ingest   │\n│  Silver (Cleansed)             │\n│    ↓  CDF + incremental        │\n│  Gold (Business-ready)         │\n│    ↓  Star/Snowflake schema    │\n│  Power BI (Consumption)        │\n│                                │\n│  Pipelines: 30+ parameterized  │\n│  Metadata tables: dozens       │\n│  RLS: Synapse + Power BI       │\n│                                │\n└────────────────────────────────┘` },
          }
        },
        'pipelineiq': {
          type: 'dir',
          children: {
            'README.md': { type: 'file', content: `# PipelineIQ\n\nAI-powered pipeline observability.\n\nProblem:  25min avg incident triage → 60 seconds\nAI:       LangChain + GPT-4o log analysis\nAlert:    Slack/email in <30s with full RCA\nAccuracy: 91% root cause across 100+ scenarios\n\nBuilt because I was tired of reading raw Airflow\nlogs at 2am. Now nobody has to.` },
          }
        },
        'querymind': {
          type: 'dir',
          children: {
            'README.md': { type: 'file', content: `# QueryMind\n\nConversational NL-to-SQL agent.\n\nValidity: <3% invalid SQL (10x improvement)\nDataset:  5M+ rows on DuckDB\nContext:  10+ turn conversation memory\n\nWatched a PM struggle 30 min writing a SQL query\nfor monthly revenue by region. Built this so nobody\nhas to be a SQL expert to ask their data questions.` },
          }
        },
        'streamsentinel': {
          type: 'dir',
          children: {
            'README.md': { type: 'file', content: `# StreamSentinel\n\nReal-time CDC streaming + AI quality.\n\nLatency:  <2s end-to-end\nScale:    10K+ events/second\nQuality:  GPT-4o auto-generates validation rules\nLineage:  6 stages via Apache Atlas\n\nAfter 2 years of batch-first, I kept hitting:\n"Can we get this data faster?" So I learned\nstreaming by building a full platform from scratch.` },
          }
        },
      }
    },
    'skills': {
      type: 'dir',
      children: {
        'data-engineering.txt': { type: 'file', content: `Azure Data Factory  ████████████ Expert\nDatabricks/Spark    ████████████ Expert\nDelta Lake          ███████████░ Advanced\nSynapse Analytics   ███████████░ Advanced\nAirflow             ██████████░░ Advanced\ndbt                 █████████░░░ Proficient\nSnowflake           ████████░░░░ Proficient` },
        'ai-ml.txt': { type: 'file', content: `LangChain           ███████████░ Advanced\nGPT-4o / OpenAI     ███████████░ Advanced\nRAG Systems         ██████████░░ Advanced\nHuggingFace         █████████░░░ Proficient\nPrompt Engineering  ████████████ Expert\nMLOps               ████████░░░░ Proficient` },
        'infrastructure.txt': { type: 'file', content: `Terraform           ████████████ Expert\nDocker              ███████████░ Advanced\nAzure DevOps        ████████████ Expert\nCI/CD Pipelines     ████████████ Expert\nKubernetes          ███████░░░░░ Learning\nGitHub Actions      ██████████░░ Advanced` },
        'languages.txt': { type: 'file', content: `Python              ████████████ Expert\nSQL                 ████████████ Expert\nPySpark             ███████████░ Advanced\nTypeScript          █████████░░░ Proficient\nBash                ██████████░░ Advanced\nGo                  ██████░░░░░░ Exploring` },
      }
    },
    'blog': {
      type: 'dir',
      children: {
        'ideas.txt': { type: 'file', content: `Upcoming posts I'm working on:\n\n→ "Why Your Data Pipeline Needs a Kill Switch"\n→ "Metadata-Driven Everything: Lessons from VMS"\n→ "The Intern Who Built an Enterprise Platform"\n→ "AI Observability: Beyond Pretty Dashboards"\n→ "Schema-Agnostic Design Patterns"\n→ "Why I Choose Boring Technology (Usually)"` },
      }
    },
    'secret': {
      type: 'dir',
      children: {
        '.easter-eggs.txt': { type: 'file', content: `You found the secret directory! 🎉\n\nTry these hidden commands:\n  → sudo hire mohan\n  → rm -rf bugs\n  → git blame life\n  → ping google.com\n  → curl happiness\n  → make coffee\n  → vim vs emacs\n  → docker run career\n  → 42\n  → matrix\n  → snake\n  → hack\n  → motivation` },
      }
    }
  }
};

function resolvePath(cwd: string, target: string): string {
  if (target === '/') return '/';
  if (target === '~') return '/';
  if (target === '..') {
    const parts = cwd.split('/').filter(Boolean);
    parts.pop();
    return '/' + parts.join('/');
  }
  if (target === '.') return cwd;
  
  const base = target.startsWith('/') ? '' : cwd;
  const parts = (base + '/' + target).split('/').filter(Boolean);
  const resolved: string[] = [];
  for (const p of parts) {
    if (p === '..') resolved.pop();
    else if (p !== '.') resolved.push(p);
  }
  return '/' + resolved.join('/');
}

function getNode(path: string): FSNode | null {
  if (path === '/' || path === '') return filesystem;
  const parts = path.split('/').filter(Boolean);
  let node: FSNode = filesystem;
  for (const p of parts) {
    if (node.type !== 'dir' || !node.children?.[p]) return null;
    node = node.children[p];
  }
  return node;
}

/* ─── Data ────────────────────────────────────── */

const fortunes = [
  '"The best systems are the ones nobody notices."',
  '"Make it work, make it right, make it fast." — Kent Beck',
  '"Premature optimization is the root of all evil." — Knuth',
  '"A system is only as good as its failure modes."',
  '"Observability isn\'t optional, it\'s oxygen."',
  '"Ship boring software. Save excitement for the architecture."',
  '"If you can\'t explain it simply, you don\'t understand it."',
  '"Data is the new oil, but pipelines are the refinery."',
  '"Your pipeline isn\'t production-ready until it\'s failed at 3am."',
  '"The best code is the code you didn\'t have to write."',
  '"Logs are love letters from your past self to your future self."',
  '"Scale is not a feature. It\'s a consequence of good design."',
  '"Every senior engineer is just a junior who never stopped asking why."',
  '"git push --force is a cry for help."',
  '"The cloud is just someone else\'s computer having a bad day."',
];

const memes = [
  `  ┌─────────────────────────────────┐
  │  "Works on my machine"          │
  │                                 │
  │  Then we'll ship                │
  │  your machine.                  │
  │                                 │
  │        — Every DevOps engineer  │
  └─────────────────────────────────┘`,
  `  Developer: "It's not a bug,
               it's a feature"
  
  QA:  ಠ_ಠ
  PM:  ಠ_ಠ
  CTO: ಠ_ಠ
  The bug: (☞ﾟ∀ﾟ)☞`,
  `  ┌─────────────────────────┐
  │   Stages of Debugging    │
  │                          │
  │  1. That can't happen    │
  │  2. That doesn't happen  │
  │     on my machine        │
  │  3. That shouldn't       │
  │     happen               │
  │  4. Why does that happen? │
  │  5. Oh, I see.           │
  │  6. How did that ever    │
  │     work?                │
  └─────────────────────────┘`,
  `  Interviewer: "Where do you see
                yourself in 5 years?"
  
  Me: "Probably still waiting for
       my Terraform apply to finish."`,
  `  ┌────────────────────────────┐
  │  My code:  *compiles*       │
  │  Me:       "I am a god."    │
  │                             │
  │  My code:  *runtime error*  │
  │  Me:       "I am a fraud."  │
  └────────────────────────────┘`,
  `  Junior: "I fixed the bug!"
  Senior: "Which one?"
  Junior: "All of them."
  Senior: "...how many tests did you break?"
  Junior: "..."
  Junior: "What are tests?"`,
  `  ╔══════════════════════════════╗
  ║  SELECT *                    ║
  ║  FROM   motivation           ║
  ║  WHERE  day = 'Monday'       ║
  ║                              ║
  ║  → 0 rows returned           ║
  ╚══════════════════════════════╝`,
  `  Kubernetes engineer:
  "My cluster has 47 nodes."

  Me, a data engineer:
  "My pipeline has 47 retries
   before it gives up and
   pages me at 3am."`,
];

/* ─── Staged Command Definitions ──────────────── */

interface StagedStep {
  type: 'spinner' | 'loading' | 'text';
  label?: string;
  content?: string;
  duration?: number;
  entryType?: HistoryEntry['type'];
  animate?: HistoryEntry['animate'];
  speed?: number;
}

function getHackStages(): StagedStep[] {
  return [
    { type: 'spinner', label: 'Initializing hack sequence...', duration: 800 },
    { type: 'loading', label: 'Bypassing firewall', duration: 1000 },
    { type: 'spinner', label: 'Accessing mainframe...', duration: 700 },
    { type: 'loading', label: 'Decrypting credentials', duration: 1200 },
    { type: 'spinner', label: 'Downloading secrets...', duration: 600 },
    {
      type: 'text',
      entryType: 'ascii',
      animate: 'typewriter',
      speed: 6,
      content: `
  ╔══════════════════════════════════╗
  ║                                  ║
  ║  ACCESS GRANTED                  ║
  ║                                  ║
  ║  Secret: Mohan is just a guy     ║
  ║  who really likes building       ║
  ║  pipelines and drinking black    ║
  ║  coffee at 2am.                  ║
  ║                                  ║
  ║  ... that's it. That's the hack. ║
  ║                                  ║
  ╚══════════════════════════════════╝`
    },
  ];
}

function getCoffeeStages(): StagedStep[] {
  return [
    { type: 'spinner', label: 'Grinding beans...', duration: 800 },
    { type: 'loading', label: 'Brewing', duration: 1500 },
    { type: 'spinner', label: 'Pouring...', duration: 500 },
    {
      type: 'text',
      animate: 'typewriter',
      speed: 10,
      content: `
  ╔═══════════════════════════╗
  ║                           ║
  ║    (  )   (  )   (  )    ║
  ║   ╭─────────────────╮    ║
  ║   │                 │    ║
  ║   │  BLACK COFFEE   │    ║
  ║   │  No sugar.      │    ║
  ║   │                 │    ║
  ║   ╰─────────────────╯    ║
  ║     ═══════════════      ║
  ║                           ║
  ╚═══════════════════════════╝

  ☕ Coffee ready. Time to build something.`
    },
  ];
}

function getPingStages(target: string): StagedStep[] {
  return [
    { type: 'text', content: `  PING ${target} (142.250.80.46): 56 data bytes`, animate: 'fade' },
    { type: 'spinner', label: `Resolving ${target}...`, duration: 600 },
    { type: 'text', content: `  64 bytes: icmp_seq=0 ttl=117 time=12.4ms`, animate: 'typewriter', speed: 12 },
    { type: 'text', content: `  64 bytes: icmp_seq=1 ttl=117 time=11.8ms`, animate: 'typewriter', speed: 12 },
    { type: 'text', content: `  64 bytes: icmp_seq=2 ttl=117 time=13.1ms`, animate: 'typewriter', speed: 12 },
    { type: 'text', content: `  --- ping statistics ---\n  3 packets transmitted, 3 received, 0% loss\n\n  (This is fake. But my uptime is real.)`, animate: 'fade' },
  ];
}

function getDockerStages(): StagedStep[] {
  return [
    { type: 'text', content: `  🐳 docker run mohan/career:latest`, animate: 'fade' },
    { type: 'spinner', label: 'Pulling from mohan/career:latest...', duration: 800 },
    { type: 'loading', label: 'Downloading layers', duration: 1200 },
    { type: 'spinner', label: 'Extracting...', duration: 500 },
    {
      type: 'text',
      animate: 'typewriter',
      speed: 8,
      content: `  Container started successfully.
  EXPOSE 80M+ rows
  EXPOSE unlimited-potential
  HEALTHCHECK: passing ✓

  Logs: "Currently building the future of
         data engineering, one pipeline
         at a time."`
    },
  ];
}

function getMatrixStages(): StagedStep[] {
  return [
    { type: 'spinner', label: 'Entering the matrix...', duration: 1000 },
    { type: 'loading', label: 'Decoding reality', duration: 800 },
    {
      type: 'text',
      entryType: 'ascii',
      animate: 'typewriter',
      speed: 5,
      content: `
  ╔══════════════════════════════════╗
  ║ 01001000 01100101 01101100      ║
  ║ 01101100 01101111              ║
  ║                                 ║
  ║    Wake up, Neo...              ║
  ║    The pipeline has you.        ║
  ║                                 ║
  ║    Follow the white cursor.     ║
  ║                                 ║
  ║ ▓▓▓▓░░▓▓░░▓▓▓▓░░▓▓░░▓▓        ║
  ║ ░░▓▓▓▓░░▓▓░░▓▓▓▓░░▓▓░░        ║
  ║ ▓▓░░▓▓▓▓░░▓▓░░▓▓▓▓░░▓▓        ║
  ╚══════════════════════════════════╝`
    },
  ];
}

function getNeofetchStages(): StagedStep[] {
  return [
    { type: 'spinner', label: 'Fetching system info...', duration: 600 },
    {
      type: 'text',
      animate: 'typewriter',
      speed: 4,
      content: `
  ╭──────────────────────────────╮
  │     ╱╲      mohan@portfolio  │
  │    ╱  ╲     ──────────────── │
  │   ╱    ╲    OS: Engineering  │
  │  ╱──────╲   Shell: zsh 5.9  │
  │ ╱        ╲  WM: systems     │
  │╱──────────╲ Theme: dark     │
  │            │ Editor: vscode  │
  │  ▓▓▓▓▓▓▓  │ CPU: caffeine   │
  │            │ GPU: ambition   │
  │  ▓▓▓▓▓▓▓  │ Uptime: 4+ yrs │
  │            │ Pkgs: too many  │
  ╰──────────────────────────────╯
   ████████████████████████████`
    },
  ];
}

function getSudoHireStages(): StagedStep[] {
  return [
    { type: 'text', content: '  [sudo] password for visitor: ********', animate: 'typewriter', speed: 30 },
    { type: 'spinner', label: 'Verifying credentials...', duration: 800 },
    { type: 'loading', label: 'Processing request', duration: 1000 },
    {
      type: 'text',
      animate: 'typewriter',
      speed: 8,
      content: `
  ✓ Request processed.
  
  ┌─────────────────────────────────────┐
  │  hiring_request.status = APPROVED   │
  │                                     │
  │  Great choice! Send an email to:    │
  │  hello@mohangowdat.com              │
  │                                     │
  │  Or better yet, DM on Instagram:    │
  │  @mohangowda_t                      │
  └─────────────────────────────────────┘`
    },
  ];
}

/* ─── Terminal Component ──────────────────────── */

const INITIAL_HISTORY: HistoryEntry[] = [
  { id: nextId(), type: "ascii", content: ASCII_BANNER, animate: "none" },
  { id: nextId(), type: "system", content: '  Welcome to my portfolio terminal! 🖥️\n  Type help or explore with ls, cd, cat.\n  Try: ls · cd projects · meme · hack · fortune', animate: "none" },
];

export const HeroTerminal = () => {
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [cwd, setCwd] = useState("/");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeStages, setActiveStages] = useState<StagedStep[]>([]);
  const [stageIndex, setStageIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const allCommands = [
    'help', 'ls', 'cd', 'cat', 'pwd', 'tree',
    'about', 'skills', 'experience', 'projects', 'philosophy', 'stack', 'contact', 'links',
    'clear', 'whoami', 'uptime', 'fortune', 'neofetch', 'meme',
    'sudo', 'rm', 'git', 'ping', 'curl', 'make', 'vim', 'docker',
    '42', 'matrix', 'snake', 'hack', 'motivation', 'history',
    'exit', 'quit', 'man', 'echo', 'date', 'top', 'htop',
  ];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [history, activeStages, stageIndex]);

  const addEntry = useCallback((content: string, type: HistoryEntry['type'] = 'output', animate: HistoryEntry['animate'] = 'fade', speed?: number) => {
    setHistory(prev => [...prev, { id: nextId(), type, content, animate, speed }]);
  }, []);

  // Stage execution system
  const runStages = useCallback((stages: StagedStep[]) => {
    setIsProcessing(true);
    setActiveStages(stages);
    setStageIndex(0);
  }, []);

  const advanceStage = useCallback(() => {
    setStageIndex(prev => {
      const next = prev + 1;
      if (next >= activeStages.length) {
        // All stages done
        setIsProcessing(false);
        setActiveStages([]);
        return 0;
      }
      return next;
    });
  }, [activeStages.length]);

  // When a staged text completes, add it to history and advance
  const handleStageComplete = useCallback(() => {
    const stage = activeStages[stageIndex];
    if (!stage) return;
    if (stage.type === 'text') {
      addEntry(stage.content || '', stage.entryType || 'output', 'none');
    }
    advanceStage();
  }, [activeStages, stageIndex, addEntry, advanceStage]);

  const executeCommand = useCallback((raw: string) => {
    const trimmed = raw.replace(/^\//, "").trim();
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0]?.toLowerCase() || '';
    const args = parts.slice(1).join(' ');

    addEntry(`${cwd === '/' ? '~' : '~' + cwd} ${raw}`, 'input', 'none');
    setSuggestions([]);

    if (!cmd) return;

    setCmdHistory(prev => [raw, ...prev]);
    setCmdHistoryIdx(-1);

    // ── Filesystem commands ──
    if (cmd === 'ls') {
      const target = args ? resolvePath(cwd, args) : cwd;
      const node = getNode(target);
      if (!node || node.type !== 'dir') {
        addEntry(`  ls: cannot access '${args || '.'}': Not a directory`, 'error', 'fade');
        return;
      }
      const entries = Object.entries(node.children || {});
      if (entries.length === 0) { addEntry('  (empty directory)', 'output', 'fade'); return; }
      const formatted = entries.map(([name, n]) =>
        n.type === 'dir' ? `  📁 ${name}/` : `  📄 ${name}`
      ).join('\n');
      addEntry(formatted, 'output', 'typewriter', 6);
      return;
    }

    if (cmd === 'cd') {
      if (!args || args === '~' || args === '/') { setCwd('/'); addEntry('  ~', 'output', 'fade'); return; }
      const target = resolvePath(cwd, args);
      const node = getNode(target);
      if (!node || node.type !== 'dir') { addEntry(`  cd: no such directory: ${args}`, 'error', 'fade'); return; }
      setCwd(target);
      addEntry(`  ~${target}`, 'output', 'fade');
      return;
    }

    if (cmd === 'cat') {
      if (!args) { addEntry('  cat: missing file argument', 'error', 'fade'); return; }
      const target = resolvePath(cwd, args);
      const node = getNode(target);
      if (!node) { addEntry(`  cat: ${args}: No such file or directory`, 'error', 'fade'); return; }
      if (node.type === 'dir') { addEntry(`  cat: ${args}: Is a directory. Use 'ls' or 'cd'.`, 'error', 'fade'); return; }
      addEntry(node.content || '  (empty file)', 'output', 'typewriter', 4);
      return;
    }

    if (cmd === 'pwd') { addEntry(`  ${cwd === '/' ? '/' : cwd}`, 'output', 'fade'); return; }

    if (cmd === 'tree') {
      const target = args ? resolvePath(cwd, args) : cwd;
      const node = getNode(target);
      if (!node || node.type !== 'dir') { addEntry(`  tree: '${args || '.'}': Not a directory`, 'error', 'fade'); return; }
      const lines: string[] = [];
      const walk = (n: FSNode, prefix: string, name: string) => {
        lines.push(`${prefix}${n.type === 'dir' ? '📁 ' : '📄 '}${name}`);
        if (n.type === 'dir' && n.children) {
          const entries = Object.entries(n.children);
          entries.forEach(([k, v], i) => {
            const isLast = i === entries.length - 1;
            walk(v, prefix + (isLast ? '  └─ ' : '  ├─ '), k);
          });
        }
      };
      walk(node, '  ', target === '/' ? '~' : target.split('/').pop() || '.');
      addEntry(lines.join('\n'), 'output', 'typewriter', 3);
      return;
    }

    // ── Info commands ──
    if (cmd === 'help') {
      addEntry(`
  ╔══ NAVIGATION ══════════════════════╗
  ║  ls [dir]      List directory      ║
  ║  cd <dir>      Change directory    ║
  ║  cat <file>    Read a file         ║
  ║  pwd           Current directory   ║
  ║  tree          Directory tree      ║
  ╠══ INFO ════════════════════════════╣
  ║  about         Who I am            ║
  ║  skills        Technical stack     ║
  ║  experience    Work history        ║
  ║  projects      Featured builds     ║
  ║  philosophy    Engineering ethos   ║
  ║  stack         Current tech stack  ║
  ║  contact       How to reach me     ║
  ║  links         GitHub, LinkedIn    ║
  ╠══ SYSTEM ══════════════════════════╣
  ║  whoami        Current user info   ║
  ║  uptime        Engineering tenure  ║
  ║  neofetch      System info         ║
  ║  history       Command history     ║
  ║  clear         Clear terminal      ║
  ╠══ FUN ═════════════════════════════╣
  ║  fortune       Random wisdom       ║
  ║  meme          Engineering humor   ║
  ║  matrix        Enter the matrix    ║
  ║  hack          Hack the mainframe  ║
  ║  snake         Play snake (kinda)  ║
  ║  motivation    Need a push?        ║
  ║  42            The answer           ║
  ╠══ EASTER EGGS ═════════════════════╣
  ║  Try: sudo, rm -rf, git blame,    ║
  ║  ping, curl, make coffee,          ║
  ║  vim vs emacs, docker run          ║
  ╚════════════════════════════════════╝
  
  💡 Pro tip: Navigate with ls/cd/cat
     to discover hidden content!`, 'output', 'typewriter', 2);
      return;
    }

    if (cmd === 'clear') { setHistory(INITIAL_HISTORY); return; }

    if (cmd === 'about') {
      addEntry(`
  ┌─ ABOUT ──────────────────────────────┐
  │                                      │
  │  Mohan Gowda T.                      │
  │  Lead Data Engineer @ Inclined Plane │
  │  Bangalore, India 🇮🇳                │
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
  │  → cd about/ for more details       │
  └──────────────────────────────────────┘`, 'output', 'typewriter', 4);
      return;
    }

    if (cmd === 'skills') {
      addEntry(`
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
  ╚══════════════════════════════════╝
  
  → cd skills/ then cat <file> for details`, 'output', 'typewriter', 3);
      return;
    }

    if (cmd === 'experience') {
      addEntry(`
  ┌─ EXPERIENCE ─────────────────────────┐
  │                                      │
  │  ▸ Lead Data Engineer                │
  │    Inclined Plane · Feb 2026-Present │
  │    Team lead (5 engineers), EMEA     │
  │    data platform, 9 env CI/CD       │
  │                                      │
  │  ▸ Data Engineer                     │
  │    Inclined Plane · Dec 2024-Feb 2026│
  │    450+ tables daily, 30+ ADF       │
  │    pipelines, Databricks transforms  │
  │                                      │
  │  ▸ Data Engineering Intern           │
  │    Sail Analytics LLP · Aug-Dec 2024 │
  │    Solo EDM pilot that triggered     │
  │    full EMEA programme rollout       │
  │                                      │
  │  Velocity: Intern → DE → Lead in    │
  │  1.5 years. 100% hike in Y1.        │
  └──────────────────────────────────────┘`, 'output', 'typewriter', 3);
      return;
    }

    if (cmd === 'projects') {
      addEntry(`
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
  │  → cd projects/<name> for deep dives │
  └──────────────────────────────────────┘`, 'output', 'typewriter', 3);
      return;
    }

    if (cmd === 'philosophy') {
      addEntry(`
  "Simple, boring, and correct beats
   clever but fragile — every time."

  ┌─ PRINCIPLES ─────────────────────────┐
  │                                      │
  │  01  End-to-end ownership            │
  │  02  Clear abstractions              │
  │  03  Reliability & observability     │
  │  04  Systems that age gracefully     │
  │  05  AI is a systems problem first   │
  │  06  If it can't run at 3am without  │
  │      you, it's not production-ready  │
  │                                      │
  └──────────────────────────────────────┘`, 'output', 'typewriter', 5);
      return;
    }

    if (cmd === 'stack') {
      addEntry(`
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
  │  Frontend  React · TypeScript · Vite │
  │                                      │
  └──────────────────────────────────────┘`, 'output', 'typewriter', 3);
      return;
    }

    if (cmd === 'contact') {
      addEntry(`
  ┌─ CONTACT ────────────────────────────┐
  │                                      │
  │  📧  hello@mohangowdat.com           │
  │  📸  instagram.com/mohangowda_t     │
  │  🔗  linkedin.com/in/mohangowdat    │
  │  💻  github.com/mohangowdatdev      │
  │  🌐  mohangowdat.com                │
  │                                      │
  │  Open to collaboration, freelance,   │
  │  and contribution opportunities.     │
  │  DMs always open on Instagram.       │
  │                                      │
  └──────────────────────────────────────┘`, 'output', 'typewriter', 4);
      return;
    }

    if (cmd === 'links') {
      addEntry(`  GitHub   → github.com/mohangowdatdev
  LinkedIn → linkedin.com/in/mohangowdat
  Insta    → instagram.com/mohangowda_t
  Site     → mohangowdat.com
  Email    → hello@mohangowdat.com`, 'output', 'typewriter', 6);
      return;
    }

    if (cmd === 'whoami') {
      addEntry(`  visitor@mohan-portfolio — guest session
  Access level: read-only
  Clearance: full portfolio access
  Hint: try 'cd secret' for hidden content ;)`, 'output', 'typewriter', 8);
      return;
    }

    if (cmd === 'uptime') {
      const start = new Date("2024-08-01");
      const now = new Date();
      const diff = now.getTime() - start.getTime();
      const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
      const years = Math.floor(months / 12);
      const rem = months % 12;
      addEntry(`  Engineering uptime: ${years > 0 ? years + ' year' + (years > 1 ? 's' : '') + ', ' : ''}${rem} months
  Promotion velocity: Intern → DE → Lead in 1.5 years
  Status: operational ✓ | All systems nominal
  Performance: 100% salary hike in year 1
  Coffee consumed: ${Math.floor(diff / (1000 * 60 * 60 * 24)) * 3} cups (estimated)`, 'output', 'typewriter', 6);
      return;
    }

    if (cmd === 'fortune') {
      addEntry(`\n  🎯 ${fortunes[Math.floor(Math.random() * fortunes.length)]}`, 'output', 'typewriter', 12);
      return;
    }

    if (cmd === 'meme') {
      addEntry(memes[Math.floor(Math.random() * memes.length)], 'output', 'typewriter', 4);
      return;
    }

    // ── Staged animated commands ──
    if (cmd === 'neofetch') { runStages(getNeofetchStages()); return; }
    if (cmd === 'matrix') { runStages(getMatrixStages()); return; }
    if (cmd === 'hack') { runStages(getHackStages()); return; }
    if (cmd === 'motivation') {
      addEntry(`
  ┌─────────────────────────────────────┐
  │                                     │
  │  "I started as a solo intern on a   │
  │   4-month pilot. No templates, no   │
  │   existing architecture, no senior  │
  │   engineer to lean on.              │
  │                                     │
  │   I built it end-to-end, delivered  │
  │   it, and that success triggered    │
  │   the full EMEA rollout.            │
  │                                     │
  │   I went from intern to leading a   │
  │   team of 5 in 1.5 years.           │
  │                                     │
  │   100% salary hike in year 1.       │
  │                                     │
  │   The lesson? Nobody's coming to    │
  │   save you. Build the thing."       │
  │                                     │
  │                    — Mohan Gowda T. │
  └─────────────────────────────────────┘`, 'output', 'typewriter', 6);
      return;
    }

    if (cmd === 'snake') {
      addEntry(`
  ┌── SNAKE (conceptual) ──────────┐
  │                                │
  │  ■ ■ ■ ■ ▸                    │
  │              ●                 │
  │                                │
  │  Score: NaN  (it's a terminal) │
  │                                │
  │  JK. I built real games on the │
  │  /about page though. Go check  │
  │  out the typing speed test,    │
  │  tic-tac-toe, memory game,     │
  │  and reaction test!            │
  │                                │
  │  → /about                      │
  └────────────────────────────────┘`, 'output', 'typewriter', 4);
      return;
    }

    if (cmd === '42') {
      addEntry(`  The Answer to the Ultimate Question of Life,
  the Universe, and Everything.

  ...but what was the question?
  (Hint: it's probably about data pipelines)`, 'output', 'typewriter', 10);
      return;
    }

    if (cmd === 'history') {
      if (cmdHistory.length === 0) { addEntry('  No command history yet.', 'output', 'fade'); return; }
      addEntry(cmdHistory.slice(0, 15).map((c, i) => `  ${String(i + 1).padStart(3)}  ${c}`).reverse().join('\n'), 'output', 'typewriter', 6);
      return;
    }

    // ── Easter egg staged commands ──
    if (cmd === 'sudo') {
      if (args.toLowerCase().includes('hire')) {
        runStages(getSudoHireStages());
      } else {
        addEntry(`  [sudo] Nice try. You don't have permission.\n  But you can always try 'sudo hire mohan' ;)`, 'output', 'typewriter', 10);
      }
      return;
    }

    if (cmd === 'rm') {
      if (trimmed.includes('-rf')) {
        addEntry(`  rm: permission denied. Nice try though! 🛡️\n\n  You can't delete my bugs.\n  They're not bugs, they're undocumented features.\n\n  (...okay, some of them are bugs)`, 'output', 'typewriter', 8);
      } else {
        addEntry(`  rm: this is a read-only portfolio terminal, friend.`, 'output', 'fade');
      }
      return;
    }

    if (cmd === 'git') {
      if (args.includes('blame')) {
        addEntry(`  git blame life\n\n  Author: Parents (initial commit)\n  Author: University (feature/education)\n  Author: Mohan (refactor/everything-else)\n\n  Commit message: "built different, shipped different"`, 'output', 'typewriter', 8);
      } else if (args.includes('push') && args.includes('force')) {
        addEntry(`  ⚠️  git push --force?\n  That's a cry for help, not a deployment strategy.`, 'output', 'typewriter', 10);
      } else if (args.includes('commit')) {
        addEntry(`  feat: portfolio terminal now has ${allCommands.length}+ commands\n  chore: added memes because life is short`, 'output', 'typewriter', 8);
      } else {
        addEntry(`  This isn't a real git repo (yet).\n  But if it were, it'd have zero merge conflicts\n  because I'd be the only contributor. 😎`, 'output', 'typewriter', 8);
      }
      return;
    }

    if (cmd === 'ping') {
      runStages(getPingStages(args || 'google.com'));
      return;
    }

    if (cmd === 'curl') {
      if (args.includes('happiness')) {
        runStages([
          { type: 'spinner', label: 'Connecting...', duration: 600 },
          { type: 'loading', label: 'Downloading happiness', duration: 1000 },
          {
            type: 'text', animate: 'typewriter', speed: 6,
            content: `  curl: (200) OK
  {
    "happiness": true,
    "source": "building cool systems",
    "side_effects": ["caffeine_dependency", "late_night_coding"],
    "recommended_dosage": "daily"
  }`
          },
        ]);
      } else {
        addEntry(`  curl: simulated response from ${args || 'nowhere'}\n  HTTP/1.1 200 OK\n  Content-Type: application/json\n  X-Powered-By: Portfolio Terminal v2.0`, 'output', 'typewriter', 8);
      }
      return;
    }

    if (cmd === 'make') {
      if (args.includes('coffee')) {
        runStages(getCoffeeStages());
      } else {
        addEntry(`  make: *** No rule to make target '${args}'. Stop.\n  (but 'make coffee' always works)`, 'output', 'fade');
      }
      return;
    }

    if (cmd === 'vim') {
      if (args.includes('emacs')) {
        addEntry(`  ⚔️  THE ETERNAL WAR ⚔️\n\n  Vim:   "I can exit faster"\n  Emacs: "I don't need to exit"\n  VS Code: *sips coffee quietly*\n\n  (I use VS Code btw. Fight me.)`, 'output', 'typewriter', 8);
      } else {
        addEntry(`  ~\n  ~\n  ~ VIM - Vi IMproved\n  ~\n  ~ type :q! to exit\n  ~ type :wq to save and exit\n  ~ type 'help' because you're stuck\n  ~\n  (JK, this is a portfolio terminal.\n   But I do know how to exit vim. AMA.)`, 'output', 'typewriter', 6);
      }
      return;
    }

    if (cmd === 'docker') {
      if (args.includes('run')) {
        runStages(getDockerStages());
      } else {
        addEntry(`  🐳 Docker is life. 8-container compose files\n  are my love language.\n\n  Try: docker run career`, 'output', 'typewriter', 8);
      }
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      addEntry(`  You can check out any time you like,\n  but you can never leave. 🎸\n\n  (Just kidding. But why would you want to leave?\n   There are ${allCommands.length}+ commands to explore!)`, 'output', 'typewriter', 8);
      return;
    }

    if (cmd === 'man') {
      addEntry(`  man ${args || '???'}: No manual entry.\n  But honestly, who reads the manual?\n  \n  Try 'help' instead — it's friendlier.`, 'output', 'typewriter', 8);
      return;
    }

    if (cmd === 'echo') {
      addEntry(`  ${args || '(silence...  even the terminal is judging you)'}`, 'output', 'fade');
      return;
    }

    if (cmd === 'date') {
      addEntry(`  ${new Date().toString()}\n  (Your time is valuable. Spend it wisely.\n   Like exploring this terminal. 😉)`, 'output', 'typewriter', 6);
      return;
    }

    if (cmd === 'top' || cmd === 'htop') {
      addEntry(`  PID   COMMAND         CPU%   MEM%
  001   data-pipelines  45.2   32.1
  002   ai-systems      28.7   24.5
  003   team-leadership  15.3   18.2
  004   indie-projects    8.1   12.8
  005   sleep             2.7    3.4

  Load average: always-shipping`, 'output', 'typewriter', 4);
      return;
    }

    // ── Command not found ──
    const close = allCommands.filter(c => c.startsWith(cmd.slice(0, 2)));
    addEntry(`  command not found: ${cmd}${close.length ? `\n  Did you mean: ${close.join(", ")}?` : ""}\n  Type 'help' for available commands.`, 'error', 'fade');

  }, [cwd, cmdHistory, addEntry, runStages, allCommands]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isProcessing) { e.preventDefault(); return; }
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.replace(/^\//, "").toLowerCase();
      let matches: string[] = [];
      const parts = partial.split(/\s+/);
      if ((parts[0] === 'cd' || parts[0] === 'cat' || parts[0] === 'ls') && parts.length > 1) {
        const pathPart = parts.slice(1).join(' ');
        const dir = pathPart.includes('/') ? resolvePath(cwd, pathPart.split('/').slice(0, -1).join('/') || '.') : cwd;
        const prefix = pathPart.includes('/') ? pathPart.split('/').pop() || '' : pathPart;
        const node = getNode(dir);
        if (node?.type === 'dir' && node.children) {
          matches = Object.keys(node.children)
            .filter(k => k.toLowerCase().startsWith(prefix.toLowerCase()))
            .map(k => `${parts[0]} ${pathPart.includes('/') ? pathPart.split('/').slice(0, -1).join('/') + '/' : ''}${k}`);
        }
      } else {
        matches = allCommands.filter(c => c.startsWith(partial));
      }
      if (matches.length === 1) {
        setInput(matches[0]);
        setSuggestions([]);
      } else if (matches.length > 1) {
        setSuggestions(matches.slice(0, 6));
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
        setCmdHistoryIdx(cmdHistoryIdx - 1);
        setInput(cmdHistory[cmdHistoryIdx - 1]);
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
      setSuggestions(allCommands.filter(c => c.startsWith(partial)).slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const cwdDisplay = cwd === '/' ? '~' : '~' + cwd;

  // Current stage being rendered
  const currentStage = activeStages[stageIndex] || null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="w-full h-full flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex flex-col h-full rounded-xl border border-border/60 overflow-hidden bg-terminal shadow-[0_0_60px_-15px_hsl(var(--primary)/0.15)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/40 bg-terminal-bar">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-dot-red" />
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-dot-yellow" />
            <div className="w-2.5 h-2.5 rounded-full bg-terminal-dot-green" />
          </div>
          <span className="text-[10px] font-mono text-muted-foreground/60 ml-2 tracking-wider uppercase">
            mohan@portfolio:{cwdDisplay}
          </span>
          <div className="ml-auto flex items-center gap-1">
            {isProcessing ? (
              <>
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[9px] font-mono text-amber-400/80">processing</span>
              </>
            ) : (
              <>
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-pulse" />
                <span className="text-[9px] font-mono text-primary/60">live</span>
              </>
            )}
          </div>
        </div>

        {/* Terminal body */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden p-4 font-mono text-[11px] leading-relaxed scrollbar-hide"
          style={{ minHeight: 0 }}
        >
          <AnimatePresence mode="popLayout">
            {history.map((entry) => (
              <motion.div
                key={entry.id}
                initial={entry.animate !== 'none' ? { opacity: 0, y: 6 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="mb-1"
              >
                {entry.type === "input" ? (
                  <div className="flex gap-2">
                    <span className="text-primary shrink-0">❯</span>
                    <span className="text-foreground/90">{entry.content}</span>
                  </div>
                ) : entry.animate === 'typewriter' && entry.type !== 'input' ? (
                  <TypewriterText
                    text={entry.content}
                    speed={entry.speed || 8}
                    className={
                      entry.type === 'error' ? 'text-destructive/80' :
                      entry.type === 'ascii' ? 'text-primary/70' :
                      entry.type === 'system' ? 'text-muted-foreground/70' :
                      'text-foreground/80'
                    }
                  />
                ) : entry.type === "error" ? (
                  <pre className="text-destructive/80 whitespace-pre-wrap">{entry.content}</pre>
                ) : entry.type === "ascii" ? (
                  <pre className="text-primary/70 whitespace-pre">{entry.content}</pre>
                ) : entry.type === "system" ? (
                  <pre className="text-muted-foreground/70 whitespace-pre-wrap">{entry.content}</pre>
                ) : (
                  <pre className="text-foreground/80 whitespace-pre-wrap">{entry.content}</pre>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Active staged animation */}
          {currentStage && (
            <motion.div
              key={`stage-${stageIndex}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-1"
            >
              {currentStage.type === 'spinner' && (
                <Spinner
                  label={currentStage.label || ''}
                  duration={currentStage.duration || 1000}
                  onComplete={() => {
                    // Spinner complete, add to history and advance
                    addEntry(`  ✓ ${currentStage.label}`, 'output', 'none');
                    advanceStage();
                  }}
                />
              )}
              {currentStage.type === 'loading' && (
                <LoadingBar
                  label={currentStage.label || ''}
                  duration={currentStage.duration || 1200}
                  onComplete={() => {
                    addEntry(`  ✓ ${currentStage.label} — complete`, 'output', 'none');
                    advanceStage();
                  }}
                />
              )}
              {currentStage.type === 'text' && (
                currentStage.animate === 'typewriter' ? (
                  <TypewriterText
                    text={currentStage.content || ''}
                    speed={currentStage.speed || 8}
                    onComplete={handleStageComplete}
                    className={
                      currentStage.entryType === 'ascii' ? 'text-primary/70' :
                      currentStage.entryType === 'error' ? 'text-destructive/80' :
                      'text-foreground/80'
                    }
                  />
                ) : (
                  <motion.pre
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className={
                      currentStage.entryType === 'ascii' ? 'text-primary/70 whitespace-pre' :
                      'text-foreground/80 whitespace-pre-wrap'
                    }
                    onAnimationComplete={handleStageComplete}
                  >
                    {currentStage.content}
                  </motion.pre>
                )
              )}
            </motion.div>
          )}

          {/* Autocomplete suggestions */}
          {suggestions.length > 1 && !isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-2 mb-1 flex-wrap"
            >
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => { setInput(s); setSuggestions([]); inputRef.current?.focus(); }}
                  className="text-[10px] px-2 py-0.5 rounded border border-primary/20 text-primary/70 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </motion.div>
          )}

          {/* Input line */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground/50 text-[10px] shrink-0">{cwdDisplay}</span>
            <span className={`shrink-0 ${isProcessing ? 'text-muted-foreground/30' : 'text-primary'}`}>❯</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              disabled={isProcessing}
              className="flex-1 bg-transparent outline-none text-foreground/90 caret-primary placeholder:text-muted-foreground/30 font-mono text-[11px] disabled:opacity-40"
              placeholder={isProcessing ? "processing..." : "type a command..."}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
