import { Phone } from 'lucide-react';
import { LandscapeCard } from './components/LandscapeCard';
import { ServicesSection } from './components/ServicesSection';
import { StudioLocationSection } from './components/StudioLocationSection';
import { CARD_LINKS, CARD_PROFILE } from './data/cardData';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#F4F3EF] text-[#141517]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print border-b border-[#E0DDD4] bg-[#F4F3EF]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element Brand wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-display text-xl font-bold tracking-tight text-[#141517] transition-colors hover:text-[#C93B16]"
          >
            {CARD_PROFILE.company}
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#4B4E54] md:flex"
          >
            <a
              href="#card"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Digital Card
            </a>
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Services
            </a>
            <a
              href="#studio"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Studio
            </a>
            <a
              href={CARD_LINKS.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              View Our Work
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center">
            <a
              href={CARD_LINKS.tel}
              className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-[#141517] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#C93B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Direct</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <LandscapeCard />
        <ServicesSection />
        <StudioLocationSection />
      </main>

      {/* Quiet Footer with working links */}
      <footer className="no-print border-t border-[#E0DDD4] bg-[#ECEAE3]">
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#141517] hover:text-[#C93B16]"
            >
              {CARD_PROFILE.company}
            </a>
            <p className="mt-1 text-xs text-[#4B4E54]">
              {CARD_PROFILE.tagline} · {CARD_PROFILE.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#4B4E54]">
            <a
              href={CARD_LINKS.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C93B16] transition-colors hover:text-[#9E2B0D] hover:underline hover:underline-offset-4"
            >
              View Our Work
            </a>
            <a
              href={CARD_LINKS.tel}
              className="font-mono tabular-nums transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              {CARD_PROFILE.phoneDisplay}
            </a>
            <a
              href={CARD_LINKS.email}
              className="transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              {CARD_PROFILE.email}
            </a>
            <a
              href={CARD_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              WhatsApp
            </a>
            <a
              href={CARD_LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Makarba, Ahmedabad
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
