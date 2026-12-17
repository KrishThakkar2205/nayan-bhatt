import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { CARD_LINKS, SERVICES } from '../data/cardData';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="no-print mx-auto w-full max-w-[1120px] border-t border-[#E0DDD4] px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#C93B16]">
            Capabilities &amp; Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141517] text-balance lg:text-4xl">
            Where creators, run the show.
          </h2>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="max-w-md text-sm leading-relaxed text-[#4B4E54] md:text-right">
            Every service below links directly to Nayan Bhatt via email or WhatsApp so brands and
            creators can start a conversation in one click.
          </p>
          <a
            href={CARD_LINKS.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-[#141517] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#C93B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
          >
            <span>View Our Work</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        {SERVICES.map((service, idx) => {
          const isFeatured = idx === 0 || idx === 3;
          return (
            <div
              key={service.id}
              className={`flex flex-col justify-between rounded-xl border border-[#E0DDD4] bg-white p-6 transition-colors duration-150 hover:border-[#141517]/40 ${
                isFeatured ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#6D717A]">
                    {service.index}.
                  </span>
                  <span className="text-xs text-[#62666E]">{service.deliverables}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#141517]">
                  <a
                    href={service.mailtoHref}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C93B16] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B16]"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4B4E54]">
                  {service.shortSummary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#F0EEE8] pt-4 text-xs font-semibold">
                <a
                  href={service.mailtoHref}
                  className="inline-flex min-h-[36px] whitespace-nowrap shrink-0 items-center gap-1.5 text-[#C93B16] transition-colors hover:text-[#9E2B0D] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B16]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inquire via Email</span>
                </a>

                <span aria-hidden="true" className="text-[#D4D1C7]">
                  /
                </span>

                <a
                  href={service.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] whitespace-nowrap shrink-0 items-center gap-1.5 text-[#141517] transition-colors hover:text-[#C93B16] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
