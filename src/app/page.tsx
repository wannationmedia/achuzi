import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GlowButton } from "@/components/GlowButton";
import { LivingBackground } from "@/components/LivingBackground";
import { LanguageChip } from "@/components/LanguageChip";
import { Waveform } from "@/components/Waveform";
import { Wordmark } from "@/components/Wordmark";

export default function WelcomePage() {
  return (
    <main
      id="main"
      className="relative flex min-h-dvh w-full justify-center overflow-hidden bg-void"
    >
      <LivingBackground />
      <div className="relative z-10 flex min-h-dvh w-full max-w-md flex-col lg:max-w-6xl lg:flex-row lg:items-center lg:gap-12 lg:px-10">
        {/* Hero portrait */}
        <div className="relative h-[52dvh] min-h-[20rem] w-full shrink-0 lg:h-[80dvh] lg:w-1/2 lg:overflow-hidden lg:rounded-[2rem] lg:border lg:border-gold-dim/30">
          <Image
            src="/brand/anubis-portrait.jpg"
            alt="ACHUZI, a gold and black Anubis companion wearing crimson headphones, in front of Africa at sunrise"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void" />
          <div className="absolute inset-x-0 top-0 flex justify-end p-4" style={{ paddingTop: "calc(env(safe-area-inset-top) + 1rem)" }}>
            <LanguageChip />
          </div>
        </div>

        {/* Copy + actions */}
        <div className="relative z-10 -mt-16 flex flex-1 flex-col items-center px-6 pb-8 text-center lg:mt-0 lg:items-start lg:px-0 lg:text-left">
          <Wordmark size="lg" tagline />
          <div className="mt-3 h-6 w-48">
            <Waveform className="h-full w-full justify-center lg:justify-start" />
          </div>

          <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-ink-dim lg:max-w-md lg:text-lg">
            Intelligence in your language.
            <br />
            Opportunity in your hands.
            <br />A brighter tomorrow. Together.
          </p>

          <div className="mt-8 flex w-full max-w-xs flex-col gap-3 lg:max-w-sm">
            <GlowButton href="/home" variant="primary" className="w-full justify-between px-6">
              Get Started <ArrowRight size={18} aria-hidden />
            </GlowButton>
            <GlowButton href="/home" variant="secondary" className="w-full">
              I Already Have an Account
            </GlowButton>
          </div>

          <p className="mt-7 text-sm leading-relaxed text-ink-dim">
            From <span className="font-semibold text-crimson-bright">Venda</span> to the world.
            <br />
            Inside Africa. For everyone.
          </p>

          <p className="mt-6 text-[0.625rem] uppercase tracking-[0.25em] text-ink-faint">
            Accessible · Multilingual · Secure · Free in African languages
          </p>
          <p className="mt-3 text-[0.625rem] uppercase tracking-[0.25em] text-ink-faint">
            Powered by <span className="text-crimson-bright">WANNATION</span> Holdings
          </p>
        </div>
      </div>
    </main>
  );
}
