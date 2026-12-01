import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Ear, Languages, ShieldCheck } from "lucide-react";
import { GlowButton } from "@/components/GlowButton";
import { LivingBackground } from "@/components/LivingBackground";
import { LanguageChip } from "@/components/LanguageChip";
import { Waveform } from "@/components/Waveform";
import { Wordmark } from "@/components/Wordmark";
import { LANGUAGES } from "@/lib/languages";

const FREE_LANGS = LANGUAGES.filter((l) => l.tier === "free").length;
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function WelcomePage() {
  return (
    <main
      id="main"
      className="relative flex min-h-dvh w-full justify-center overflow-hidden bg-void"
    >
      <LivingBackground />
      <div className="relative z-10 flex min-h-dvh w-full max-w-md flex-col lg:max-w-6xl lg:flex-row lg:items-center lg:gap-14 lg:px-10">
        {/* Hero: the companion, framed like a live feed */}
        <div className="fade-in relative h-[54dvh] min-h-[20rem] w-full shrink-0 overflow-hidden lg:h-[82dvh] lg:w-1/2 lg:rounded-[2.25rem] lg:border lg:border-gold-dim/30 lg:shadow-[0_40px_120px_-40px_rgba(232,49,58,0.55)]">
          <div className="kenburns absolute inset-0">
            <Image
              src="/brand/anubis-portrait.jpg"
              alt="ACHUZI, a gold and black Anubis companion wearing crimson headphones, in front of Africa at sunrise"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div className="scanline absolute inset-0" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-transparent to-void" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_45%,transparent,rgba(6,4,7,0.55))]" />
          <div className="hud-corners absolute inset-6 hidden opacity-70 lg:block" aria-hidden />

          <div
            className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-5 lg:p-8"
            style={{ paddingTop: "calc(env(safe-area-inset-top) + 1.25rem)" }}
          >
            <span className="rise inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-gold-dim/30 bg-void/50 px-3 py-2 text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-ink-dim backdrop-blur-md" style={step(4)}>
              <span className="live-dot" aria-hidden />
              Online
            </span>
            <LanguageChip />
          </div>

          <p className="rise absolute bottom-8 left-8 hidden font-display text-[0.625rem] tracking-[0.3em] text-gold-bright/70 lg:block" style={step(8)}>
            VENDA · 22.95°S 30.48°E
          </p>
        </div>

        {/* Copy + actions */}
        <div className="relative z-10 -mt-20 flex flex-1 flex-col items-center px-6 pb-8 text-center lg:mt-0 lg:items-start lg:px-0 lg:text-left">
          <div className="rise" style={step(1)}>
            <Wordmark size="lg" tagline animate />
          </div>
          <div className="rise mt-3 h-6 w-48" style={step(2)}>
            <Waveform className="h-full w-full justify-center lg:justify-start" />
          </div>

          <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-ink-dim lg:max-w-md lg:text-xl lg:leading-relaxed">
            <span className="rise block" style={step(3)}>Intelligence in your language.</span>
            <span className="rise block" style={step(4)}>Opportunity in your hands.</span>
            <span className="rise block text-ink" style={step(5)}>A brighter tomorrow. Together.</span>
          </p>

          <ul className="rise mt-7 hidden gap-2 lg:flex" style={step(6)} aria-label="Always free">
            {[
              { icon: Languages, text: `${FREE_LANGS} languages free` },
              { icon: Ear, text: "Voice, Braille, sign" },
              { icon: ShieldCheck, text: "Private by default" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="card-glow flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-ink-dim">
                <Icon size={14} className="text-gold-bright" aria-hidden />
                {text}
              </li>
            ))}
          </ul>

          <div className="rise mt-8 flex w-full max-w-xs flex-col gap-3 lg:max-w-sm" style={step(7)}>
            <GlowButton href="/home" variant="primary" className="w-full justify-between px-6 py-3.5">
              Get Started <ArrowRight size={18} aria-hidden />
            </GlowButton>
            <GlowButton href="/home" variant="secondary" className="w-full py-3.5">
              I Already Have an Account
            </GlowButton>
          </div>

          <p className="rise mt-7 text-sm leading-relaxed text-ink-dim" style={step(8)}>
            From <span className="font-semibold text-crimson-bright">Venda</span> to the world.
            <br />
            Inside Africa. For everyone.
          </p>

          <div className="rise mt-6 flex w-full max-w-xs items-center gap-3 lg:max-w-sm" style={step(9)} aria-hidden>
            <span className="hairline-crimson flex-1" />
            <span className="font-display text-[0.5625rem] tracking-[0.35em] text-gold-dim">NDAA · AA</span>
            <span className="hairline-crimson flex-1" />
          </div>
          <p className="rise mt-4 text-[0.625rem] uppercase tracking-[0.25em] text-ink-faint" style={step(10)}>
            Powered by <span className="text-crimson-bright">WANNATION</span> Holdings
          </p>
        </div>
      </div>
    </main>
  );
}
