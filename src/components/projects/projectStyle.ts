import {
  Bot, Clapperboard, Globe, GraduationCap, HeartPulse, House, LayoutDashboard, LayoutGrid, Plane, ShoppingBag, Smartphone, Sparkles,
  Trophy, Users, UtensilsCrossed, WandSparkles, Workflow, type LucideIcon,
} from "lucide-react";
import type { Platform, ProjectFilter, Sector } from "@/data/projects";

export const platformIcon: Record<Platform, LucideIcon> = { web: Globe, mobile: Smartphone, bot: Bot };

export const sectorStyle: Record<Sector, { Icon: LucideIcon; chip: string; kanji: string }> = {
  commerce: { Icon: ShoppingBag, chip: "bg-shu-soft text-shu-deep", kanji: "商" },
  health: { Icon: HeartPulse, chip: "bg-sakura-soft text-[#c2566e]", kanji: "癒" },
  travel: { Icon: Plane, chip: "bg-asagi text-ai", kanji: "旅" },
  saas: { Icon: LayoutDashboard, chip: "bg-ai-soft text-ai", kanji: "業" },
  media: { Icon: Clapperboard, chip: "bg-kin-soft text-[#9a7633]", kanji: "映" },
  education: { Icon: GraduationCap, chip: "bg-matcha-soft text-[#5d7a3d]", kanji: "学" },
  sports: { Icon: Trophy, chip: "bg-shu-soft text-shu-deep", kanji: "動" },
  property: { Icon: House, chip: "bg-kin-soft text-[#9a7633]", kanji: "家" },
  social: { Icon: Users, chip: "bg-sakura-soft text-[#c2566e]", kanji: "縁" },
  food: { Icon: UtensilsCrossed, chip: "bg-kin-soft text-[#9a7633]", kanji: "食" },
  creative: { Icon: WandSparkles, chip: "bg-ai-soft text-ai", kanji: "芸" },
  automation: { Icon: Workflow, chip: "bg-matcha-soft text-[#5d7a3d]", kanji: "機" },
};

export const filterIcon: Record<ProjectFilter, LucideIcon> = {
  all: LayoutGrid,
  web: Globe,
  mobile: Smartphone,
  ai: Sparkles,
  commerce: ShoppingBag,
  health: HeartPulse,
  travel: Plane,
};

export const pad2 = (n: number) => String(n).padStart(2, "0");
