"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Filter,
  Search,
  Tag,
  Target,
  Timer,
} from "lucide-react";
import { format, isAfter, parseISO, subDays } from "date-fns";

import { documents, memories, quickStats, tagPalette, tasks } from "@/data/sampleData";

type TimeframeFilter = "7d" | "30d" | "all";

const timeframeOptions: { value: TimeframeFilter; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "all", label: "All time" },
];

const statusPalette: Record<string, string> = {
  Draft: "bg-zinc-100 text-zinc-800",
  "In review": "bg-amber-100 text-amber-800",
  Published: "bg-emerald-100 text-emerald-800",
};

const taskBg: Record<string, string> = {
  Now: "border-emerald-200 bg-emerald-50",
  Next: "border-amber-200 bg-amber-50",
  Later: "border-slate-200 bg-white",
};

const priorityDot: Record<string, string> = {
  High: "bg-rose-500",
  Medium: "bg-amber-500",
  Low: "bg-slate-400",
};

function TagPill({ tag }: { tag: string }) {
  const palette = tagPalette[tag] ?? "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${palette}`}>
      <Tag className="h-3 w-3" />
      {tag.replace("-", " ")}
    </span>
  );
}

export function SecondBrainDashboard() {
  const [query, setQuery] = useState("");
  const [timeframe, setTimeframe] = useState<TimeframeFilter>("30d");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredMemories = useMemo(() => {
    return memories.filter((memory) => {
      const searchHit = query
        ? `${memory.title} ${memory.summary} ${memory.highlights.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase())
        : true;

      const tagHit = activeTag ? memory.tags.includes(activeTag) : true;

      const timeframeHit = (() => {
        if (timeframe === "all") return true;
        const bound = timeframe === "7d" ? 7 : 30;
        return isAfter(parseISO(memory.date), subDays(new Date(), bound));
      })();

      return searchHit && tagHit && timeframeHit;
    });
  }, [query, timeframe, activeTag]);

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const searchHit = query
        ? `${doc.title} ${doc.summary} ${doc.tags.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase())
        : true;
      const tagHit = activeTag ? doc.tags.includes(activeTag) : true;
      return searchHit && tagHit;
    });
  }, [query, activeTag]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchHit = query
        ? `${task.title} ${task.context}`.toLowerCase().includes(query.toLowerCase())
        : true;
      const tagHit = activeTag
        ? task.relatedDocs.some((docId) =>
            documents.find((doc) => doc.id === docId)?.tags.includes(activeTag)
          )
        : true;
      return searchHit && tagHit;
    });
  }, [query, activeTag]);

  const activeTags = Array.from(
    new Set([...memories.flatMap((m) => m.tags), ...documents.flatMap((d) => d.tags)])
  );

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-600">
              Personal command center
            </p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-900">
              Second Brain Review OS
            </h1>
            <p className="mt-3 max-w-3xl text-base text-slate-600">
              Review memories, documents, and tasks from a single surface. Filter by tags, narrow the
              time horizon, and leave every weekly review with clear priorities.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <label className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search memories, docs, tasks"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full border-none p-0 text-sm text-slate-900 outline-none"
              />
            </label>
            <div className="flex w-full gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1 text-sm font-medium sm:w-auto">
              {timeframeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTimeframe(option.value)}
                  className={`flex-1 rounded-xl px-3 py-1 transition ${
                    timeframe === option.value
                      ? "bg-white text-emerald-600 shadow"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`rounded-full border px-3 py-1 text-sm transition ${
              activeTag === null
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            <Filter className="mr-1 inline h-4 w-4" /> All tags
          </button>
          {activeTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
              className={`rounded-full border px-3 py-1 text-sm capitalize transition ${
                activeTag === tag
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              {tag.replace("-", " ")}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <CalendarDays className="h-6 w-6 text-emerald-500" />
          <p className="mt-4 text-sm font-medium text-slate-500">Next review</p>
          <p className="text-xl font-semibold text-slate-900">{quickStats.nextReview}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <CheckCircle2 className="h-6 w-6 text-sky-500" />
          <p className="mt-4 text-sm font-medium text-slate-500">Weekly reflection</p>
          <p className="text-base text-slate-700">{quickStats.weeklyReflection}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Target className="h-6 w-6 text-rose-500" />
          <p className="mt-4 text-sm font-medium text-slate-500">Current focus</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-700">
            {quickStats.focusAreas.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <header className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Memories</p>
                <h2 className="text-2xl font-semibold text-slate-900">Anchors & insights</h2>
              </div>
              <Clock3 className="h-5 w-5 text-slate-400" />
            </header>
            <div className="mt-6 space-y-6">
              {filteredMemories.map((memory) => (
                <div key={memory.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{format(parseISO(memory.date), "EEE, MMM d")}</span>
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-medium text-slate-700">
                      <Timer className="h-3 w-3 text-emerald-500" /> {memory.sentiment}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900">{memory.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{memory.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {memory.tags.map((tag) => (
                      <TagPill key={`${memory.id}-${tag}`} tag={tag} />
                    ))}
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                        Highlights
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {memory.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                        Action items
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {memory.actionItems.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {memory.linkedDocs.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <FileText className="h-3.5 w-3.5" />
                      <span>Linked docs:</span>
                      {memory.linkedDocs.map((docId) => {
                        const doc = documents.find((d) => d.id === docId);
                        return (
                          <span key={docId} className="rounded-full bg-white px-2 py-0.5 text-slate-700">
                            {doc?.title ?? docId}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              {filteredMemories.length === 0 && (
                <p className="text-sm text-slate-500">No memories match the current filters.</p>
              )}
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <header className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Documents</p>
                <h2 className="text-2xl font-semibold text-slate-900">Workspace library</h2>
              </div>
              <FileText className="h-5 w-5 text-slate-400" />
            </header>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100">
              <table className="min-w-full divide-y divide-slate-100 text-left">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredDocs.map((doc) => (
                    <tr key={doc.id} className="bg-white/80">
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{doc.title}</p>
                        <p className="text-xs text-slate-500">{doc.summary}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {doc.tags.map((tag) => (
                            <span
                              key={`${doc.id}-${tag}`}
                              className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{doc.category}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            statusPalette[doc.status]
                          }`}
                        >
                          {doc.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{format(parseISO(doc.lastUpdated), "MMM d")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredDocs.length === 0 && (
                <div className="p-4 text-sm text-slate-500">No documents match the current filters.</div>
              )}
            </div>
          </article>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <header className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tasks</p>
                <h2 className="text-2xl font-semibold text-slate-900">Execution lane</h2>
              </div>
              <Timer className="h-5 w-5 text-slate-400" />
            </header>
            <div className="mt-4 space-y-4">
              {(["Now", "Next", "Later"] as const).map((lane) => (
                <div key={lane} className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
                    <span className="h-2 w-2 rounded-full bg-slate-300" /> {lane}
                  </div>
                  {filteredTasks.filter((task) => task.status === lane).map((task) => (
                    <div
                      key={task.id}
                      className={`rounded-2xl border p-4 ${taskBg[task.status]} transition hover:border-slate-400`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                          <p className="mt-1 text-xs text-slate-500">{task.context}</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <span className={`h-2 w-2 rounded-full ${priorityDot[task.priority]}`} />
                          {task.priority}
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <Clock3 className="h-3.5 w-3.5" />
                        {task.dueDate ? `Due ${format(parseISO(task.dueDate), "MMM d")}` : "Flexible"}
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        Owner: {task.owner}
                      </div>
                      {task.relatedDocs.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {task.relatedDocs.map((docId) => {
                            const doc = documents.find((d) => d.id === docId);
                            return (
                              <span key={docId} className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-700">
                                {doc?.title ?? docId}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                  {filteredTasks.filter((task) => task.status === lane).length === 0 && (
                    <p className="text-xs text-slate-400">No tasks in this lane.</p>
                  )}
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Ritual</p>
                <h2 className="mt-2 text-2xl font-semibold">Weekly review checklist</h2>
              </div>
            </div>
            <ol className="mt-4 space-y-3 text-sm text-slate-100">
              <li className="flex gap-4">
                <span className="font-semibold text-slate-400">01</span>
                Capture quick wins & lessons in the memory stream.
              </li>
              <li className="flex gap-4">
                <span className="font-semibold text-slate-400">02</span>
                Sweep docs: publish drafts, add PARA tags, archive junk.
              </li>
              <li className="flex gap-4">
                <span className="font-semibold text-slate-400">03</span>
                Promote tasks: confirm &ldquo;Now&rdquo; lane only holds 3 items max.
              </li>
              <li className="flex gap-4">
                <span className="font-semibold text-slate-400">04</span>
                Schedule next focus block + accountability check-in.
              </li>
            </ol>
          </article>
        </div>
      </section>
    </div>
  );
}
