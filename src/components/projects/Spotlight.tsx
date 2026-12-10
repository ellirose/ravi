"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, Pause, Play, Sparkles } from "lucide-react";
import { useState } from "react";
import { projectSrc, spotlight, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";
import { useInView, usePrefersReducedMotion } from "../motion";
import { pad2, platformIcon, sectorStyle } from "./projectStyle";

const N = spotlight.length;
const DURATION = 7000;

/** Where each card of the deck sits, by its distance from the front. */
function deckPose(k: number) {
  if (k === 0) return { transform: "translate3d(0,0,0) rotate(0deg) scale(1)", opacity: 1, zIndex: 30 };
  if (k === 1) return { transform: "translate3d(7%,-13%,0) rotate(2deg) scale(0.92)", opacity: 0.85, zIndex: 20 };
  if (k === 2) return { transform: "translate3d(13%,-25%,0) rotate(4deg) scale(0.84)", opacity: 0.5, zIndex: 10 };
  if (k === N - 1) return { transform: "translate3d(-16%,10%,0) rotate(-6deg) scale(1.02)", opacity: 0, zIndex: 40 };
  return { transform: "translate3d(18%,-34%,0) rotate(6deg) scale(0.76)", opacity: 0, zIndex: 0 };
}

/**
 * Flagship projects as a fanned deck of prints: the front card leaves to the
 * lower left as the next rises into place. Auto-advances while in view;
 * hovering, focusing or the pause button holds it.
 */
export function Spotlight({ onOpen, held }: { onOpen: (p: Project) => void; held: boolean }) {
  const { t, locale } = useI18n();
  const s = t.showcase;
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>("0px");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const pr = spotlight[index];
  const sec = sectorStyle[pr.sector];
  const running = !paused && !hover && !held && inView && !reduced;
  const go = (d: number) => setIndex((i) => (i + d + N) % N);

  return (
    <div
      ref={ref}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        {/* deck */}
        <div className="relative pt-[16%] pr-[11%]">
          <span aria-hidden className="absolute top-[4%] -left-4 size-[clamp(6rem,14vw,11rem)] rounded-full bg-shu shadow-[0_30px_60px_-24px_rgb(224_74_60/0.6)] sm:-left-8" />
          <span aria-hidden className="tategaki absolute top-[18%] right-0 hidden font-jp text-lg font-bold text-sumi/30 sm:block">注目作品</span>
          <div className="relative aspect-[16/9]">
            {spotlight.map((it, i) => {
              const k = (i - index + N) % N;
              return (
                <button
                  key={it.id}
                  type="button"
                  tabIndex={k === 0 ? 0 : -1}
                  aria-hidden={k !== 0}
                  onClick={() => (k === 0 ? onOpen(it) : setIndex(i))}
                  aria-label={`${s.view}: ${it.title}`}
                  className="group absolute inset-0 overflow-hidden rounded-[22px] bg-paper shadow-float ring-[7px] ring-paper transition-[transform,opacity] duration-[1100ms] ease-[var(--ease-silk)] focus-visible:outline-none focus-visible:ring-shu sm:ring-[9px]"
                  style={{ ...deckPose(k), pointerEvents: k === 0 ? "auto" : "none" }}
                >
                  <Image
                    src={projectSrc(it)}
                    alt={k === 0 ? it.title : ""}
                    fill
                    priority={i === 0}
                    sizes="(min-width:1024px) 52vw, 92vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-[1.035]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex translate-y-2 items-center gap-2 rounded-full bg-sumi/85 py-1.5 pr-1.5 pl-4 text-sm font-bold text-paper opacity-0 shadow-lift backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {s.view}
                    <span className="grid size-7 place-items-center rounded-full bg-shu"><ArrowUpRight className="size-4" strokeWidth={2.6} /></span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* brief */}
        <div className="relative">
          <div className="flex items-end gap-4">
            <span className="font-display text-[clamp(4.5rem,8vw,7rem)] leading-[0.8] font-semibold tracking-tight text-sumi tabular-nums">{pad2(index + 1)}</span>
            <span className="pb-1 font-display text-2xl font-medium text-sumi-mute tabular-nums">/ {pad2(N)}</span>
            <span className="mb-1.5 ml-auto flex items-center gap-2 rounded-full bg-sumi px-3.5 py-1.5 text-xs font-bold tracking-[0.2em] text-paper uppercase">
              <span className={`size-2 rounded-full bg-shu ${running ? "animate-blink" : ""}`} /> {s.spotlight}
            </span>
          </div>

          <div key={pr.id} className="animate-fade-up mt-7">
            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${sec.chip}`}>
                <sec.Icon className="size-4" strokeWidth={2.2} /> {s.sectors[pr.sector]}
              </span>
              {pr.platforms.map((pl) => {
                const Icon = platformIcon[pl];
                return (
                  <span key={pl} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-sm font-bold text-sumi shadow-soft">
                    <Icon className="size-4 text-shu" strokeWidth={2.2} /> {s.platforms[pl]}
                  </span>
                );
              })}
              {pr.ai ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sumi px-3 py-1 text-sm font-bold text-paper">
                  <Sparkles className="size-4 text-kin" strokeWidth={2.2} /> {s.aiBadge}
                </span>
              ) : null}
            </div>
            <h3 className="mt-5 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.02] font-semibold tracking-tight text-sumi">{pr.title}</h3>
            {pr.site ? (
              <p className="mt-2 flex items-center gap-2 font-mono text-sm text-sumi-mute"><Globe className="size-4" /> {pr.site}</p>
            ) : null}
            <p className="mt-5 max-w-xl text-[1.15rem] leading-relaxed text-sumi-soft">{pr.summary[locale]}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {pr.stack.map((x) => (
                <li key={x} className="rounded-full border border-sumi/10 bg-paper px-3.5 py-1.5 text-[0.92rem] font-semibold text-sumi-soft shadow-soft">{x}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(pr)}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-shu pr-2 pl-7 text-lg font-semibold text-white shadow-[0_18px_30px_-12px_rgb(224_74_60/0.6)] transition hover:-translate-y-0.5 hover:bg-shu-deep"
            >
              {s.view}
              <span className="grid size-10 place-items-center rounded-full bg-white/20 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-5" strokeWidth={2.5} />
              </span>
            </button>
            <div className="flex items-center gap-2">
              <button type="button" aria-label={s.prev} onClick={() => go(-1)} className="grid size-12 place-items-center rounded-full border-2 border-sumi/12 bg-paper text-sumi transition hover:border-shu hover:text-shu">
                <ArrowLeft className="size-5" strokeWidth={2.4} />
              </button>
              <button type="button" aria-label={paused ? s.play : s.pause} onClick={() => setPaused((p) => !p)} className="grid size-12 place-items-center rounded-full border-2 border-sumi/12 bg-paper text-sumi transition hover:border-shu hover:text-shu">
                {paused ? <Play className="size-5 translate-x-px" fill="currentColor" /> : <Pause className="size-5" fill="currentColor" />}
              </button>
              <button type="button" aria-label={s.next} onClick={() => go(1)} className="grid size-12 place-items-center rounded-full border-2 border-sumi/12 bg-paper text-sumi transition hover:border-shu hover:text-shu">
                <ArrowRight className="size-5" strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* tabs with progress */}
      <div className="no-scrollbar -mx-5 mt-12 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-6">
        {spotlight.map((it, i) => (
          <button
            key={it.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-current={i === index ? "true" : undefined}
            className={`group relative flex w-56 shrink-0 items-center gap-3 overflow-hidden rounded-2xl p-2 pr-3 text-left transition sm:w-auto ${i === index ? "bg-paper shadow-lift" : "bg-paper/50 hover:bg-paper"}`}
          >
            <span className="relative aspect-[4/3] w-14 shrink-0 overflow-hidden rounded-xl">
              <Image src={projectSrc(it)} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[11px] font-bold text-sumi-mute">{pad2(i + 1)}</span>
              <span className={`block truncate text-[0.95rem] font-bold ${i === index ? "text-sumi" : "text-sumi-soft"}`}>{it.title}</span>
            </span>
            <span className="absolute inset-x-3 bottom-0 h-[3px] overflow-hidden rounded-full bg-sumi/8">
              {i === index ? (
                <span
                  key={`${index}-${reduced}`}
                  className="block h-full origin-left rounded-full bg-shu"
                  style={reduced ? undefined : { animation: `spot-grow ${DURATION}ms linear forwards`, animationPlayState: running ? "running" : "paused" }}
                  onAnimationEnd={() => !reduced && go(1)}
                />
              ) : null}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
