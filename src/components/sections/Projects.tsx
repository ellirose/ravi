"use client";

import { ChevronDown, Globe, LayoutGrid, Smartphone, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { matchesFilter, projectFilters, projects, projectStats, type Project, type ProjectFilter } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";
import { CountUp, Reveal } from "../motion";
import { ProjectCard } from "../projects/ProjectCard";
import { filterIcon } from "../projects/projectStyle";
import { ProjectViewer } from "../projects/ProjectViewer";
import { Spotlight } from "../projects/Spotlight";

const INITIAL = 9;

const statSeals = [
  { key: "projects", value: projectStats.total, Icon: LayoutGrid, tone: "bg-sumi text-paper", accent: "text-shu" },
  { key: "web", value: projectStats.web, Icon: Globe, tone: "bg-paper text-sumi", accent: "text-ai" },
  { key: "mobile", value: projectStats.mobile, Icon: Smartphone, tone: "bg-paper text-sumi", accent: "text-matcha" },
  { key: "ai", value: projectStats.ai, Icon: Sparkles, tone: "bg-paper text-sumi", accent: "text-kin" },
] as const;

/** The heart of the portfolio: a spotlight deck of flagship work, then every project, filterable. */
export function Projects() {
  const { t } = useI18n();
  const s = t.showcase;
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [viewer, setViewer] = useState<{ items: Project[]; index: number } | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  const list = useMemo(() => projects.filter((p) => matchesFilter(p, filter)), [filter]);
  const visible = expanded ? list : list.slice(0, INITIAL);
  const counts = useMemo(() => Object.fromEntries(projectFilters.map((f) => [f, projects.filter((p) => matchesFilter(p, f)).length])), []);

  useEffect(() => {
    const rail = railRef.current;
    const btn = rail?.querySelector<HTMLButtonElement>(`[data-f="${filter}"]`);
    if (!rail || !btn) return;
    setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
    rail.scrollTo({ left: btn.offsetLeft - (rail.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }, [filter, t]);

  const choose = (f: ProjectFilter) => {
    setFilter(f);
    setExpanded(false);
  };

  return (
    <section id="projects" className="tex tex-plaster relative overflow-hidden bg-[#f6f1e9] py-24 sm:py-32">
      <span aria-hidden className="tategaki pointer-events-none absolute top-20 right-3 font-jp text-[clamp(4rem,9vw,8rem)] leading-none text-sumi/[0.05] select-none">制作</span>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* header */}
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal variant="up">
            <p className="text-sm font-bold tracking-[0.3em] text-shu uppercase">{s.eyebrow}</p>
            <h2 className="mt-3 max-w-3xl font-display text-[clamp(2.6rem,5.8vw,5.4rem)] leading-[1.02] font-medium tracking-tight">{s.title}</h2>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-sumi-soft">{s.body}</p>
          </Reveal>
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {statSeals.map((st, i) => (
              <Reveal key={st.key} variant="scale" delay={120 + i * 90} className="flex flex-col items-center gap-2.5">
                <div className={`group relative grid size-[4.6rem] place-items-center rounded-full shadow-lift sm:size-24 ${st.tone}`}>
                  <span aria-hidden className={`absolute -inset-1.5 rounded-full border-[1.5px] border-dashed border-current opacity-25 transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:rotate-90 ${st.accent}`} />
                  <span className="flex flex-col items-center">
                    <st.Icon className={`mb-0.5 size-4 sm:size-5 ${st.accent}`} strokeWidth={2.2} />
                    <CountUp to={st.value} className="font-display text-[1.6rem] leading-none font-semibold sm:text-[2rem]" />
                  </span>
                </div>
                <span className="max-w-[6.5rem] text-center text-[0.8rem] leading-tight font-bold text-sumi-soft sm:text-sm">{s.stats[st.key]}</span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* spotlight */}
        <Reveal variant="fade" className="mt-16 sm:mt-20">
          <Spotlight held={viewer !== null} onOpen={(p) => setViewer({ items: projects, index: projects.indexOf(p) })} />
        </Reveal>

        {/* all projects */}
        <Reveal variant="up" className="mt-24 flex items-center gap-5">
          <h3 className="font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-medium tracking-tight">{s.allTitle}</h3>
          <span className="h-px flex-1 bg-sumi/12" />
          <span className="font-jp text-2xl text-shu" aria-hidden>一覧</span>
        </Reveal>

        <Reveal variant="fade" className="sticky top-24 z-30 mt-8 -mx-5 px-5 sm:mx-0 sm:px-0">
          <div ref={railRef} role="tablist" aria-label={s.allTitle} className="no-scrollbar relative flex gap-1 overflow-x-auto rounded-full border border-sumi/8 bg-paper/90 p-1.5 shadow-lift backdrop-blur-xl">
            <span aria-hidden className="absolute top-1.5 bottom-1.5 rounded-full bg-sumi transition-all duration-500 ease-[var(--ease-silk)]" style={{ left: pill.left, width: pill.width }} />
            {projectFilters.map((f) => {
              const Icon = filterIcon[f];
              const on = f === filter;
              return (
                <button
                  key={f}
                  data-f={f}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  onClick={() => choose(f)}
                  className={`relative z-10 flex shrink-0 grow items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[0.95rem] font-semibold whitespace-nowrap transition-colors duration-300 ${on ? "text-paper" : "text-sumi-soft hover:text-sumi"}`}
                >
                  <Icon className="size-[18px]" strokeWidth={2} />
                  {s.filters[f]}
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${on ? "bg-shu text-white" : "bg-kinu text-sumi-mute"}`}>{counts[f]}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div key={filter} role="tabpanel" className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p.id} variant="rise" delay={(i % 3) * 90} className="h-full">
              <ProjectCard project={p} n={projects.indexOf(p) + 1} onOpen={() => setViewer({ items: list, index: i })} />
            </Reveal>
          ))}
        </div>

        {list.length > INITIAL && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="group inline-flex h-16 items-center gap-3 rounded-full border-2 border-sumi/12 bg-paper pr-2 pl-8 text-lg font-semibold shadow-soft transition hover:border-shu hover:shadow-lift"
            >
              {expanded ? s.less : `${s.more} (${list.length - INITIAL})`}
              <span className={`grid size-12 place-items-center rounded-full bg-shu text-white transition-transform duration-500 ${expanded ? "rotate-180" : "group-hover:translate-y-0.5"}`}>
                <ChevronDown className="size-6" strokeWidth={2.4} />
              </span>
            </button>
          </div>
        )}
      </div>

      {viewer ? <ProjectViewer items={viewer.items} index={viewer.index} onIndex={(i) => setViewer((v) => (v ? { ...v, index: i } : v))} onClose={() => setViewer(null)} /> : null}
    </section>
  );
}
