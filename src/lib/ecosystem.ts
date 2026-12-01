import { Bot, LayoutGrid, Music2, Mic, Cpu, Brain, type LucideIcon } from "lucide-react";

/**
 * WANNATION ecosystem connections shown in the app. None are wired yet:
 * see docs/ECOSYSTEM-PLAN.md for the integration plan and order.
 */
export type EcosystemLink = {
  id: string;
  name: string;
  blurb: string;
  icon: LucideIcon;
  status: "Soon" | "Planned" | "Beta";
};

export const ECOSYSTEM: EcosystemLink[] = [
  { id: "wanbot", name: "WANBOT", blurb: "Your agent that gets tasks done", icon: Bot, status: "Soon" },
  { id: "wannation-os", name: "WANNATION OS", blurb: "One login, every WAN app", icon: LayoutGrid, status: "Planned" },
  { id: "wanbeat", name: "WANbeat", blurb: "Music that defines us", icon: Music2, status: "Planned" },
  { id: "podcast", name: "Thizwan Podcast", blurb: "Episodes, notes, transcripts", icon: Mic, status: "Planned" },
  { id: "models", name: "Your own models", blurb: "Ollama, local or your API key", icon: Cpu, status: "Planned" },
  { id: "brain", name: "Second Brain", blurb: "Private memory on your device", icon: Brain, status: "Planned" },
];
