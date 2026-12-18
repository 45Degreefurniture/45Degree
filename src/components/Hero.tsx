import { ArrowRight, Calendar } from 'lucide-react';
import { HERO_IMAGE, SHOWROOM_INFO } from '../data/showroomData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreCollection: () => void;
  onBookVisit: () => void;
}

export function Hero({ onExploreCollection, onBookVisit }: HeroProps) {
  return (
    <section className="relative w-full min-h-[80vh] lg:min-h-[86vh] flex items-end overflow-hidden bg-[#141312] border-b border-[#2E2A26]">
      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fallbackTitle="45 Degree — Islamabad Showroom"
          className="w-full h-full object-cover object-center animate-hero-kenburns"
        />
      </div>

      {/* Measured dark obsidian scrim ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/55 to-[#141312]/25"
      />

      {/* Subtle architectural 45° drafting corner framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 right-8 w-16 h-16 border-t border-r border-[#C8A878]/35"
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="animate-hero-enter text-xs sm:text-sm font-medium tracking-[0.16em] text-[#C8A878] mb-4">
            {SHOWROOM_INFO.addressLine1} · {SHOWROOM_INFO.addressLine2}
          </p>

          <h1 className="animate-hero-enter-delay-1 font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.04] font-normal tracking-tight text-[#F3EFE7] text-balance mb-8">
            Elevate Your Living Space
          </h1>

          <div className="animate-hero-enter-delay-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreCollection}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A878]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#F3EFE7] bg-[#1C1A18]/75 hover:bg-[#24211E] border border-[#C8A878]/45 hover:border-[#C8A878] backdrop-blur-xs transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE7]"
            >
              <Calendar className="w-4 h-4 text-[#C8A878]" />
              <span>Book a Showroom Visit</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
