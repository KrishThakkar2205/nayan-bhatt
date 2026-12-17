import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildVCardDataUri, CARD_LINKS, CARD_PROFILE } from '../data/cardData';

export function StudioLocationSection() {
  const [imageError, setImageError] = useState(false);
  const vCardUri = useMemo(() => buildVCardDataUri(), []);

  return (
    <section
      id="studio"
      className="no-print mx-auto w-full max-w-[1120px] border-t border-[#E0DDD4] px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Studio Visual + Address Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E0DDD4] bg-white lg:col-span-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1D1F23]">
            {!imageError ? (
              <img
                src={CARD_PROFILE.studioImage}
                alt="InfluRunner creator production studio in Makarba, Ahmedabad"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141517] via-[#22252A] to-[#2F211C] p-6 text-center text-white">
                <span className="font-display text-2xl font-bold tracking-tight">
                  {CARD_PROFILE.company}
                </span>
                <span className="mt-1 text-xs text-[#C9CDD6]">{CARD_PROFILE.cityRegion}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-medium text-[#FFD0C2]">Ahmedabad Studio</p>
                <p className="mt-0.5 font-display text-lg font-semibold">
                  Siddhivinayak Towers · C-722
                </p>
              </div>
              <a
                href={CARD_LINKS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex min-h-[36px] whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#141517] transition-colors hover:bg-[#F4F3EF]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C93B16]" aria-hidden="true" />
                <span>Open Maps</span>
              </a>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#141517]">
                Ahmedabad Office &amp; Studio
              </h2>
              <a
                href={CARD_LINKS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-start gap-2.5 text-sm leading-relaxed text-[#4B4E54] transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C93B16]" aria-hidden="true" />
                <span>{CARD_PROFILE.address}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Direct Links & Portfolio Panel */}
        <div
          id="direct-connect"
          className="flex flex-col justify-between rounded-2xl border border-[#E0DDD4] bg-white p-6 lg:col-span-5 lg:p-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#C93B16]">Direct Connect</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141517]">
              Reach {CARD_PROFILE.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B4E54]">
              Connect with {CARD_PROFILE.company} directly via phone, WhatsApp, email, or explore
              our recent campaigns.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={CARD_LINKS.tel}
                className="flex min-h-[48px] items-center justify-between rounded-lg border border-[#E0DDD4] px-4 py-3 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#C93B16]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{CARD_PROFILE.phoneDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#62666E]" aria-hidden="true" />
              </a>

              <a
                href={CARD_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-lg border border-[#E0DDD4] px-4 py-3 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                <span className="inline-flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-[#C93B16]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#62666E]" aria-hidden="true" />
              </a>

              <a
                href={CARD_LINKS.email}
                className="flex min-h-[48px] items-center justify-between rounded-lg border border-[#E0DDD4] px-4 py-3 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#C93B16]" aria-hidden="true" />
                  <span className="truncate">{CARD_PROFILE.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#62666E]" aria-hidden="true" />
              </a>

              <a
                href={CARD_LINKS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-lg border border-[#E0DDD4] px-4 py-3 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
              >
                <span className="inline-flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C93B16]" aria-hidden="true" />
                  <span>Directions · Makarba, Ahmedabad</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#62666E]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F0EEE8] pt-5">
            <a
              href={CARD_LINKS.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#141517] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#C93B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
            >
              <span>View Our Work</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={vCardUri}
              download="Nayan_Bhatt_InfluRunner.vcf"
              className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C93B16] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#AE3110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B16]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
