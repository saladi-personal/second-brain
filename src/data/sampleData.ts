export type Memory = {
  id: string;
  title: string;
  date: string;
  summary: string;
  sentiment: "energized" | "confident" | "stressed" | "curious";
  tags: string[];
  highlights: string[];
  linkedDocs: string[];
  actionItems: string[];
};

export type DocumentSummary = {
  id: string;
  title: string;
  category: "Process" | "Research" | "Reference" | "Archive";
  lastUpdated: string;
  status: "Draft" | "In review" | "Published";
  tags: string[];
  format: "Notion" | "Google Doc" | "PDF" | "Markdown";
  owner: string;
  summary: string;
};

export type Task = {
  id: string;
  title: string;
  status: "Now" | "Next" | "Later";
  priority: "High" | "Medium" | "Low";
  dueDate?: string;
  owner: string;
  relatedDocs: string[];
  context: string;
};

export const memories: Memory[] = [
  {
    id: "mem-2026-02-12",
    title: "MLS exam drills + real estate comp review",
    date: "2026-02-12",
    summary:
      "Knocked out the finance + ethics sections with a 92% average. Biggest gap is still the municipal disclosure checklist.",
    sentiment: "energized",
    tags: ["real-estate", "exam", "study"],
    highlights: [
      "Spaced repetition deck feels dialed — 180 mature cards",
      "Need fresher examples for Ohio-specific contract clauses",
    ],
    linkedDocs: ["doc-safe-mls-playbook", "doc-contract-cheatsheet"],
    actionItems: [
      "Add utility easement examples to the deck",
      "Schedule a mock exam focused on disclosure questions",
    ],
  },
  {
    id: "mem-2026-02-10",
    title: "Oracle Integration Cloud accelerator demo",
    date: "2026-02-10",
    summary:
      "Shipped the proof-of-concept for automated reconciliation flows. Client liked the timeline visualizer.",
    sentiment: "confident",
    tags: ["oracle", "integration", "client-work"],
    highlights: [
      "Used streaming adapters to cut sync time by 30%",
      "Need to refactor the monitoring dashboard before handoff",
    ],
    linkedDocs: ["doc-oic-accelerator", "doc-streaming-adapter"],
    actionItems: [
      "Capture pre/post metrics for the case study",
      "Record a 10-min Loom walking through alert escalation",
    ],
  },
  {
    id: "mem-2026-02-05",
    title: "Second brain architecture sketch",
    date: "2026-02-05",
    summary:
      "Laid out the pillars: capture (docs + audio), organize (projects, pillars, resources), and execute (tasks + reviews).",
    sentiment: "curious",
    tags: ["second-brain", "design", "systems"],
    highlights: [
      "Settled on PARA as the top-level structure",
      "Need automation to sync local files + cloud notes",
    ],
    linkedDocs: ["doc-second-brain-architecture"],
    actionItems: [
      "Map current documents into PARA buckets",
      "Decide on canonical storage (Notion vs local markdown)",
    ],
  },
];

export const documents: DocumentSummary[] = [
  {
    id: "doc-second-brain-architecture",
    title: "Second Brain Architecture v1",
    category: "Process",
    lastUpdated: "2026-02-05",
    status: "Draft",
    tags: ["second-brain", "system-design"],
    format: "Notion",
    owner: "Naresh",
    summary:
      "Defines the vision, PARA structure, and review rituals for the personal knowledge system.",
  },
  {
    id: "doc-safe-mls-playbook",
    title: "SAFE MLS Exam Playbook",
    category: "Reference",
    lastUpdated: "2026-02-11",
    status: "In review",
    tags: ["real-estate", "exam"],
    format: "Google Doc",
    owner: "Naresh",
    summary:
      "Modular study system with topic weights, question patterns, and spaced repetition schedule.",
  },
  {
    id: "doc-oic-accelerator",
    title: "Oracle Integration Accelerator",
    category: "Research",
    lastUpdated: "2026-02-09",
    status: "Published",
    tags: ["oracle", "automation"],
    format: "PDF",
    owner: "Naresh",
    summary:
      "Client-ready positioning doc plus implementation checklist for the reconciliation accelerator.",
  },
  {
    id: "doc-contract-cheatsheet",
    title: "Ohio Purchase Contract Cheat Sheet",
    category: "Reference",
    lastUpdated: "2026-02-08",
    status: "Draft",
    tags: ["real-estate", "legal"],
    format: "Markdown",
    owner: "Naresh",
    summary:
      "Clause-by-clause breakdown with negotiation levers and caveats for Columbus market norms.",
  },
  {
    id: "doc-streaming-adapter",
    title: "Streaming Adapter Runbook",
    category: "Process",
    lastUpdated: "2026-02-10",
    status: "Published",
    tags: ["oracle", "runbook"],
    format: "Markdown",
    owner: "Naresh",
    summary:
      "Operational guide for keeping the streaming adapters healthy (alerts, dashboards, rollback steps).",
  },
];

export const tasks: Task[] = [
  {
    id: "task-01",
    title: "Draft weekly review ritual",
    status: "Now",
    priority: "High",
    dueDate: "2026-02-16",
    owner: "Akshat",
    relatedDocs: ["doc-second-brain-architecture"],
    context: "Need a repeatable checklist for reviewing memories, docs, and tasks every Sunday.",
  },
  {
    id: "task-02",
    title: "Tag existing docs with PARA",
    status: "Now",
    priority: "Medium",
    owner: "Naresh",
    relatedDocs: ["doc-second-brain-architecture", "doc-safe-mls-playbook"],
    context: "Create canonical tags so search + filtering works in the new UI.",
  },
  {
    id: "task-03",
    title: "Integrate Google Drive connector",
    status: "Next",
    priority: "High",
    dueDate: "2026-02-20",
    owner: "Akshat",
    relatedDocs: [],
    context: "Allow pulling document metadata via API instead of static JSON.",
  },
  {
    id: "task-04",
    title: "Backfill MLS practice exam notes",
    status: "Next",
    priority: "Medium",
    owner: "Naresh",
    relatedDocs: ["doc-safe-mls-playbook"],
    context: "Upload the handwritten notes so they can be searched and linked.",
  },
  {
    id: "task-05",
    title: "Design task-to-memory backlinks",
    status: "Later",
    priority: "Low",
    owner: "Akshat",
    relatedDocs: [],
    context: "So each memory card shows what tasks emerged from it.",
  },
];

export const quickStats = {
  weeklyReflection: "You captured 6 new memories, published 1 doc, and closed 3 tasks this week.",
  nextReview: "Sunday, Feb 16 @ 5:00 PM",
  focusAreas: [
    "Ship the weekly review ritual",
    "Tighten MLS contract knowledge",
    "Automate document ingestion",
  ],
};

export const tagPalette: Record<string, string> = {
  "second-brain": "bg-violet-100 text-violet-700",
  "system-design": "bg-indigo-100 text-indigo-700",
  oracle: "bg-sky-100 text-sky-700",
  automation: "bg-sky-100 text-sky-700",
  integration: "bg-cyan-100 text-cyan-700",
  "real-estate": "bg-amber-100 text-amber-700",
  exam: "bg-lime-100 text-lime-700",
  study: "bg-emerald-100 text-emerald-700",
  "client-work": "bg-blue-100 text-blue-700",
  runbook: "bg-teal-100 text-teal-700",
  legal: "bg-rose-100 text-rose-700",
  design: "bg-purple-100 text-purple-700",
  systems: "bg-purple-100 text-purple-700",
};
