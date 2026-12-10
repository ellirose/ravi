"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { projectSrc, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";
import { Tilt } from "../motion";
import { pad2, platformIcon, sectorStyle } from "./projectStyle";

/**
 * A project as a shoji panel: the showcase image framed in a paper card,
 * the number stamped like a hanko, stack chips along the bottom rail.
 */
export function ProjectCard({ project: pr, n, onOpen }: { project: Project; n: number; onOpen: () => void }) {
  const { t, locale } = useI18n();
  const s = t.showcase;
  const sec = sectorStyle[pr.sector];
  const extra = pr.stack.length - 4;

  return (
    <Tilt
      as="button"
      type="button"
      max={5}
      onClick={onOpen}
      aria-label={`${s.view}: ${pr.title}`}
      className="group block h-full w-full cursor-pointer text-left focus-visible:outline-none"
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-sumi/8 bg-paper shadow-soft transition-shadow duration-500 group-hover:shadow-float group-focus-visible:ring-4 group-focus-visible:ring-shu">
        <div className="relative m-2.5 mb-0 aspect-[16/9] overflow-hidden rounded-[18px] bg-kinu">
          <Image
            src={projectSrc(pr)}
            alt={pr.title}
            fill
            sizes="(min-width:1280px) 30vw, (min-width:640px) 46vw, 94vw"
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-[1.06]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sumi/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute top-3 left-3 rounded-full bg-sumi/75 px-2.5 py-1 font-mono text-[11px] font-bold text-paper tabular-nums backdrop-blur">No.{pad2(n)}</span>
          {pr.ai ? (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-paper/92 px-2.5 py-1 text-[11px] font-bold text-sumi shadow-soft backdrop-blur">
              <Sparkles className="size-3.5 text-shu" strokeWidth={2.4} /> {s.aiBadge}
            </span>
          ) : null}
          <span className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 translate-y-3 items-center gap-2 rounded-full bg-shu py-1.5 pr-1.5 pl-4 text-sm font-bold whitespace-nowrap text-white opacity-0 shadow-lift transition duration-500 ease-[var(--ease-spring)] group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:hidden">
            {s.view}
            <span className="grid size-6 place-items-center rounded-full bg-white/20"><ArrowUpRight className="size-4" strokeWidth={2.6} /></span>
          </span>
        </div>

        <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
          <div className="flex items-center justify-between gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${sec.chip}`}>
              <sec.Icon className="size-3.5" strokeWidth={2.4} /> {s.sectors[pr.sector]}
            </span>
            <span className="flex items-center gap-1.5 text-sumi-mute">
              {pr.platforms.map((pl) => {
                const Icon = platformIcon[pl];
                return <Icon key={pl} aria-label={s.platforms[pl]} className="size-[18px]" strokeWidth={2} />;
              })}
            </span>
          </div>
          <h3 className="mt-3 font-display text-[1.6rem] leading-tight font-semibold tracking-tight text-sumi transition-colors group-hover:text-shu">{pr.title}</h3>
          <p className="mt-1.5 line-clamp-2 text-[1rem] leading-relaxed text-sumi-soft">{pr.summary[locale]}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {pr.stack.slice(0, 4).map((x) => (
              <span key={x} className="rounded-full bg-kinu px-2.5 py-1 text-xs font-semibold text-sumi-soft">{x}</span>
            ))}
            {extra > 0 ? <span className="rounded-full bg-kinu px-2.5 py-1 text-xs font-bold text-sumi-mute">+{extra}</span> : null}
          </div>
        </div>
        {/* kanji watermark */}
        <span aria-hidden className="pointer-events-none absolute right-4 bottom-2 font-jp text-6xl leading-none text-sumi/[0.04] transition-colors duration-500 group-hover:text-shu/10">{sec.kanji}</span>
      </article>
    </Tilt>
  );
}
