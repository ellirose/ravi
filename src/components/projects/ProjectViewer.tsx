"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Globe, Sparkles, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PROJECT_H, PROJECT_W, projectSrc, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";
import { pad2, platformIcon, sectorStyle } from "./projectStyle";

/**
 * Full-screen project viewer: the showcase image on a dark stage (click to
 * zoom into the detail), the brief and stack beside it, prev/next across the
 * current list by arrows, keys, swipe or the thumbnail strip.
 */
export function ProjectViewer({ items, index, onIndex, onClose }: { items: Project[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { t, locale } = useI18n();
  const s = t.showcase;
  const pr = items[index];
  const sec = sectorStyle[pr.sector];
  const closeBtn = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [zoom, setZoom] = useState(false);

  const go = useCallback((d: number) => { setZoom(false); onIndex((index + d + items.length) % items.length); }, [index, items.length, onIndex]);
  const close = useCallback(() => { setVisible(false); window.setTimeout(onClose, 380); }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => setVisible(true));
    closeBtn.current?.focus();
    return () => { document.body.style.overflow = prev; opener?.focus(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  useEffect(() => {
    const st = strip.current;
    const thumb = st?.querySelector<HTMLElement>(`[data-i="${index}"]`);
    if (st && thumb) st.scrollTo({ left: thumb.offsetLeft - (st.clientWidth - thumb.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  // Zoom toward the point that was clicked.
  const toggleZoom = (e?: React.MouseEvent) => {
    const el = stage.current;
    if (zoom || !el) { setZoom(false); return; }
    const r = el.getBoundingClientRect();
    const fx = e ? (e.clientX - r.left) / r.width : 0.5;
    const fy = e ? (e.clientY - r.top) / r.height : 0.5;
    setZoom(true);
    requestAnimationFrame(() => {
      el.scrollTo({ left: fx * el.scrollWidth - r.width / 2, top: fy * el.scrollHeight - r.height / 2 });
    });
  };

  return createPortal(
    <div
      data-project-viewer
      role="dialog"
      aria-modal="true"
      aria-label={pr.title}
      className={`fixed inset-0 z-[80] flex flex-col bg-sumi/88 p-2.5 backdrop-blur-xl transition-opacity duration-400 sm:p-5 ${visible ? "opacity-100" : "opacity-0"}`}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className={`mx-auto flex min-h-0 w-full max-w-[1560px] flex-1 flex-col overflow-y-auto rounded-[26px] bg-paper shadow-float transition duration-500 ease-[var(--ease-silk)] lg:grid lg:grid-cols-[minmax(0,1fr)_390px] lg:overflow-hidden ${visible ? "translate-y-0 scale-100" : "translate-y-6 scale-[0.98]"}`}
      >
        {/* stage */}
        <div className="relative shrink-0 bg-[#1d2130] lg:min-h-0">
          <div
            ref={stage}
            className={`relative size-full ${zoom ? "overflow-auto cursor-zoom-out" : "grid cursor-zoom-in place-items-center overflow-hidden p-3 sm:p-6"}`}
            onClick={toggleZoom}
            onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
            onTouchEnd={(e) => {
              const st = touch.current;
              touch.current = null;
              if (!st || zoom) return;
              const dx = e.changedTouches[0].clientX - st.x;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - st.y)) go(dx < 0 ? 1 : -1);
            }}
          >
            <Image
              key={pr.id}
              src={projectSrc(pr)}
              alt={pr.title}
              width={PROJECT_W}
              height={PROJECT_H}
              sizes="1672px"
              className={`animate-fade-up rounded-xl ${zoom ? "h-auto max-w-none" : "h-auto max-h-full w-auto max-w-full object-contain shadow-float"}`}
              style={zoom ? { width: "max(1672px, 140%)" } : undefined}
            />
          </div>
          {/* stage controls */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between sm:inset-x-5 sm:top-5">
            <span className="rounded-full bg-sumi/70 px-3 py-1.5 font-mono text-xs font-bold text-paper tabular-nums backdrop-blur">
              {pad2(index + 1)} / {pad2(items.length)}
            </span>
            <button
              type="button"
              onClick={() => toggleZoom()}
              className="pointer-events-auto flex items-center gap-2 rounded-full bg-sumi/70 px-3.5 py-1.5 text-xs font-bold text-paper backdrop-blur transition hover:bg-shu"
            >
              {zoom ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
              <span className="hidden sm:inline">{zoom ? s.unzoom : s.zoom}</span>
            </button>
          </div>
          <button type="button" aria-label={s.prev} onClick={() => go(-1)} className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-sumi shadow-lift backdrop-blur transition hover:bg-shu hover:text-white sm:left-5 sm:size-12">
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
          <button type="button" aria-label={s.next} onClick={() => go(1)} className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-sumi shadow-lift backdrop-blur transition hover:bg-shu hover:text-white sm:right-5 sm:size-12">
            <ArrowRight className="size-5" strokeWidth={2.4} />
          </button>
        </div>

        {/* brief */}
        <aside className="tex tex-washi relative flex flex-col gap-6 p-6 sm:p-8 lg:min-h-0 lg:overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
            <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-2xl bg-shu font-jp text-3xl font-bold text-white shadow-lift">{sec.kanji}</span>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label={s.close}
              className="grid size-12 place-items-center rounded-full bg-sumi text-paper shadow-lift transition hover:rotate-90 hover:bg-shu"
            >
              <X className="size-5" strokeWidth={2.4} />
            </button>
          </div>
          <div key={pr.id} className="animate-fade-up">
            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${sec.chip}`}>
                <sec.Icon className="size-4" strokeWidth={2.2} /> {s.sectors[pr.sector]}
              </span>
              {pr.ai ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sumi px-3 py-1 text-sm font-bold text-paper">
                  <Sparkles className="size-4 text-kin" strokeWidth={2.2} /> {s.aiBadge}
                </span>
              ) : null}
              {pr.concept ? <span className="rounded-full border border-sumi/15 px-3 py-1 text-sm font-bold text-sumi-soft">{s.concept}</span> : null}
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.05] font-semibold tracking-tight text-sumi">{pr.title}</h2>
            {pr.site ? (
              <p className="mt-2 flex items-center gap-2 font-mono text-sm text-sumi-mute">
                <Globe className="size-4" strokeWidth={2} /> {pr.site}
              </p>
            ) : null}
            <p className="mt-5 text-[1.12rem] leading-relaxed text-sumi-soft">{pr.summary[locale]}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {pr.platforms.map((pl) => {
                const Icon = platformIcon[pl];
                return (
                  <span key={pl} className="inline-flex items-center gap-2 rounded-xl bg-kinu px-3 py-2 text-sm font-bold text-sumi">
                    <Icon className="size-4.5 text-shu" strokeWidth={2.2} /> {s.platforms[pl]}
                  </span>
                );
              })}
            </div>

            <h3 className="mt-8 text-xs font-bold tracking-[0.3em] text-sumi-mute uppercase">{s.stack}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {pr.stack.map((x) => (
                <li key={x} className="rounded-full border border-sumi/10 bg-paper px-3.5 py-1.5 text-[0.95rem] font-semibold text-sumi-soft shadow-soft">{x}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* strip */}
      <div ref={strip} className="no-scrollbar mx-auto mt-3 hidden w-full max-w-[1560px] gap-2.5 overflow-x-auto px-1 py-1 sm:flex">
        {items.map((it, i) => (
          <button
            key={it.id}
            data-i={i}
            type="button"
            aria-label={it.title}
            aria-current={i === index ? "true" : undefined}
            onClick={() => { setZoom(false); onIndex(i); }}
            className={`relative aspect-video h-16 shrink-0 overflow-hidden rounded-lg ring-2 transition ${i === index ? "ring-shu" : "opacity-55 ring-transparent hover:opacity-100"}`}
          >
            <Image src={projectSrc(it)} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
