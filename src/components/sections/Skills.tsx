"use client";

import { Apple, Atom, BrainCircuit, Clapperboard, CodeXml, Database, Hand, Layers, MessagesSquare, PenTool, Server, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { skillCount, skillGroups, sphereGroups, type SkillSet } from "@/data/skills";
import { useI18n } from "@/i18n/LanguageProvider";
import { ToolSphere, GROUP_COLORS } from "../canvas/ToolSphere";
import { CountUp, Reveal } from "../motion";

const groupStyle: Record<string, { Icon: LucideIcon; kanji: string }> = {
  web: { Icon: CodeXml, kanji: "礎" },
  frontend: { Icon: Atom, kanji: "表" },
  backend: { Icon: Server, kanji: "裏" },
  data: { Icon: Database, kanji: "蔵" },
  ai: { Icon: BrainCircuit, kanji: "智" },
  bots: { Icon: MessagesSquare, kanji: "話" },
  tools: { Icon: Wrench, kanji: "道" },
  mobile: { Icon: Smartphone, kanji: "携" },
  design: { Icon: PenTool, kanji: "彩" },
  video: { Icon: Clapperboard, kanji: "映" },
};
const setIcon: Record<NonNullable<SkillSet["label"]>, LucideIcon> = { ios: Apple, android: Smartphone, cross: Layers };

/** Skills: a draggable sphere of the headline tools, then every discipline as a card. */
export function Skills() {
  const { t } = useI18n();
  const k = t.skills;
  return (
    <section id="skills" className="tex tex-washi relative overflow-hidden bg-[#fdf4f2] py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal variant="up">
              <p className="text-sm font-bold tracking-[0.3em] text-shu uppercase">{k.eyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.6rem)] leading-[1.04] font-medium tracking-tight">{k.title}</h2>
              <p className="mt-5 max-w-xl text-xl leading-relaxed text-sumi-soft">{k.body}</p>
            </Reveal>
            <Reveal variant="up" delay={150} className="mt-10 flex flex-wrap gap-4">
              {[
                { v: skillCount, label: k.count, tone: "bg-sumi text-paper" },
                { v: skillGroups.length, label: k.disciplines, tone: "bg-paper text-sumi" },
              ].map((x) => (
                <div key={x.label} className={`flex items-baseline gap-3 rounded-[22px] px-6 py-4 shadow-lift ${x.tone}`}>
                  <CountUp to={x.v} className="font-display text-5xl leading-none font-semibold" />
                  <span className="text-base font-bold opacity-75">{x.label}</span>
                </div>
              ))}
            </Reveal>
            {/* legend */}
            <Reveal variant="fade" delay={250} className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-2.5">
              {skillGroups.map((g, i) => (
                <span key={g.key} className="flex items-center gap-2.5 text-[0.95rem] font-semibold text-sumi-soft">
                  <span className="size-3 shrink-0 rounded-full" style={{ background: GROUP_COLORS[i] }} />
                  {k.groups[g.key as keyof typeof k.groups]}
                </span>
              ))}
            </Reveal>
          </div>

          {/* marumado window holding the sphere */}
          <Reveal variant="scale" className="relative mx-auto aspect-square w-full max-w-[600px]">
            <div aria-hidden className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-shu/30" />
            <div className="absolute inset-4 rounded-full bg-paper shadow-float ring-1 ring-sumi/5 sm:inset-6" />
            <div aria-hidden className="absolute inset-[13%] rounded-full border border-sumi/6" />
            <ToolSphere groups={sphereGroups} className="absolute inset-4 size-[calc(100%-2rem)] rounded-full sm:inset-6 sm:size-[calc(100%-3rem)]" />
            <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-sumi px-4 py-2 text-sm font-semibold whitespace-nowrap text-paper shadow-lift">
              <Hand className="size-4.5" strokeWidth={2} /> {k.sphereHint}
            </span>
          </Reveal>
        </div>

        {/* discipline cards */}
        <div className="mt-20 columns-1 gap-6 sm:columns-2 xl:columns-4">
          {skillGroups.map((g, i) => {
            const { Icon, kanji } = groupStyle[g.key];
            const color = GROUP_COLORS[i];
            const n = g.sets.reduce((m, s) => m + s.tools.length, 0);
            return (
              <Reveal key={g.key} variant="rise" delay={(i % 4) * 90} className="mb-6 break-inside-avoid">
                <article className="group relative overflow-hidden rounded-[26px] bg-paper shadow-lift transition duration-500 hover:-translate-y-1 hover:shadow-float">
                  <div aria-hidden className="h-2" style={{ background: color }} />
                  <div className="relative p-6 sm:p-7">
                    <span aria-hidden className="pointer-events-none absolute top-4 right-5 font-jp text-6xl leading-none opacity-[0.09] transition-opacity duration-500 group-hover:opacity-20" style={{ color }}>{kanji}</span>
                    <span className="grid size-14 place-items-center rounded-[18px] text-white shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" style={{ background: color }}>
                      <Icon className="size-7" strokeWidth={1.8} />
                    </span>
                    <p className="mt-5 font-mono text-xs font-bold tracking-wider text-sumi-mute">{String(i + 1).padStart(2, "0")} · {n} {k.count}</p>
                    <h3 className="mt-1.5 font-display text-[1.55rem] leading-tight font-semibold text-sumi">{k.groups[g.key as keyof typeof k.groups]}</h3>
                    <div className="mt-5 space-y-4">
                      {g.sets.map((set, si) => {
                        const SetIcon = set.label ? setIcon[set.label] : null;
                        return (
                          <div key={si}>
                            {set.label && SetIcon ? (
                              <p className="mb-2 flex items-center gap-2 text-sm font-bold text-sumi">
                                <SetIcon className="size-4" strokeWidth={2.2} style={{ color }} /> {k.sets[set.label]}
                              </p>
                            ) : null}
                            <ul className="flex flex-wrap gap-1.5">
                              {set.tools.map((tool) => (
                                <li key={tool} className="rounded-full border border-sumi/8 bg-washi px-3 py-1.5 text-[0.9rem] font-semibold text-sumi-soft transition hover:-translate-y-0.5 hover:border-current hover:text-sumi">
                                  {tool}
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
