import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Share2,
} from 'lucide-react';
import {
  buildVCardDataUri,
  CARD_LINKS,
  CARD_PROFILE,
  SERVICES,
} from '../data/cardData';

type CardFinish = 'obsidian' | 'ivory';

export function LandscapeCard() {
  const [finish, setFinish] = useState<CardFinish>('obsidian');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const vCardUri = useMemo(() => buildVCardDataUri(), []);
  const shareUrl = useMemo(() => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return 'https://influrunner.com';
  }, []);

  const isDark = finish === 'obsidian';

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${CARD_PROFILE.name} · ${CARD_PROFILE.company}`,
          text: `${CARD_PROFILE.tagline} — ${CARD_PROFILE.phoneDisplay} | ${CARD_PROFILE.email}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if user cancels or share fails
      }
    }
    await handleCopy('link', shareUrl);
  };

  return (
    <section
      id="card"
      aria-label="Digital Business Card"
      className="mx-auto w-full max-w-[1120px] px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-10"
    >
      {/* Card Controls Bar */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-[#E8E6E0] p-1">
          <button
            type="button"
            onClick={() => setFinish('obsidian')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517] ${
              isDark
                ? 'bg-[#141517] text-[#F7F6F2] shadow-sm'
                : 'text-[#4B4E54] hover:text-[#141517]'
            }`}
          >
            Obsidian Finish
          </button>
          <button
            type="button"
            onClick={() => setFinish('ivory')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171614] ${
              !isDark
                ? 'bg-[#FBF8F1] text-[#171614] shadow-sm ring-1 ring-[#D8D0C0]'
                : 'text-[#4B4E54] hover:text-[#141517]'
            }`}
          >
            Ivory Finish
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg border border-[#D8D5CD] bg-white px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors duration-150 hover:border-[#141517] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
          >
            {copiedField === 'link' ? (
              <Check className="h-3.5 w-3.5 text-[#C93B16]" aria-hidden="true" />
            ) : (
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copiedField === 'link' ? 'Link Copied' : 'Share Card'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg border border-[#D8D5CD] bg-white px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors duration-150 hover:border-[#141517] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Landscape</span>
          </button>

          <a
            href={CARD_LINKS.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border border-[#141517] bg-[#141517] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2C2F36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141517]"
          >
            <span>View Our Work</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={vCardUri}
            download="Nayan_Bhatt_InfluRunner.vcf"
            className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-[#C93B16] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#AE3110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B16]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save Contact (.vcf)</span>
          </a>
        </div>
      </div>

      {/* Landscape Card Container (preserved horizontal proportion across viewports) */}
      <div className="w-full overflow-x-auto pb-2">
        <article
          className={`print-card relative mx-auto grid min-w-[780px] grid-cols-12 overflow-hidden rounded-2xl transition-colors duration-200 ${
            isDark
              ? 'border border-[#272A30] bg-[#111214] text-[#F7F6F2] shadow-[0_26px_64px_-18px_rgba(17,18,20,0.34)]'
              : 'border border-[#DDD5C5] bg-[#FBF8F1] text-[#171614] shadow-[0_26px_64px_-18px_rgba(45,38,24,0.14)]'
          }`}
        >
          {/* Left Landscape Column: Brand, Person & Direct Hyperlinked Contact */}
          <div
            className={`col-span-6 flex flex-col justify-between p-8 lg:p-10 ${
              isDark ? 'border-r border-white/10' : 'border-r border-[#E6DFD1]'
            }`}
          >
            {/* Brand + Tagline */}
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <a
                    href="#studio"
                    className={`group inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isDark
                        ? 'focus-visible:outline-[#FF7A57]'
                        : 'focus-visible:outline-[#B83214]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-base font-bold tracking-tight transition-transform duration-150 group-hover:scale-105 ${
                        isDark
                          ? 'bg-[#E85026] text-white'
                          : 'bg-[#171614] text-[#FBF8F1]'
                      }`}
                    >
                      IR
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {CARD_PROFILE.company}
                    </span>
                  </a>

                  <div className="mt-2">
                    <a
                      href="#services"
                      className={`inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-150 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isDark
                          ? 'text-[#FF8563] hover:text-[#FFA38A] focus-visible:outline-[#FF7A57]'
                          : 'text-[#B83214] hover:text-[#8E240C] focus-visible:outline-[#B83214]'
                      }`}
                    >
                      <span>{CARD_PROFILE.tagline}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <a
                  href={CARD_LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`whitespace-nowrap text-right font-mono text-[11px] uppercase tracking-wider transition-colors duration-150 hover:underline hover:underline-offset-4 ${
                    isDark
                      ? 'text-[#9CA1AB] hover:text-white'
                      : 'text-[#5E5A50] hover:text-[#171614]'
                  }`}
                >
                  Ahmedabad, IN
                </a>
              </div>

              {/* Cardholder Name */}
              <div className="mt-9">
                <a
                  href={vCardUri}
                  download="Nayan_Bhatt_InfluRunner.vcf"
                  title="Click to download Nayan Bhatt contact card (.vcf)"
                  className={`group inline-flex flex-col rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    isDark
                      ? 'focus-visible:outline-[#FF7A57]'
                      : 'focus-visible:outline-[#B83214]'
                  }`}
                >
                  <h1 className="font-display text-4xl font-bold tracking-tight text-balance group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 lg:text-[2.65rem] lg:leading-[1.08]">
                    {CARD_PROFILE.name}
                  </h1>
                </a>
                <div
                  className={`mt-2 flex items-center gap-2 text-xs font-medium ${
                    isDark ? 'text-[#B4B8C1]' : 'text-[#545047]'
                  }`}
                >
                  <span>{CARD_PROFILE.role}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href="#services"
                    className="transition-colors hover:underline hover:underline-offset-4"
                  >
                    Creator Operations &amp; Brand Partnerships
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Hyperlinked Contact Stack */}
            <div
              className={`mt-8 space-y-3 border-t pt-6 ${
                isDark ? 'border-white/10' : 'border-[#E6DFD1]'
              }`}
            >
              {/* Phone & WhatsApp Row */}
              <div className="flex items-center justify-between gap-3">
                <a
                  href={CARD_LINKS.tel}
                  className={`group inline-flex min-h-[40px] items-center gap-3 rounded-md text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? 'text-[#F7F6F2] hover:text-[#FF8563] focus-visible:outline-[#FF7A57]'
                      : 'text-[#171614] hover:text-[#B83214] focus-visible:outline-[#B83214]'
                  }`}
                >
                  <Phone
                    className={`h-4 w-4 shrink-0 ${
                      isDark ? 'text-[#FF8563]' : 'text-[#B83214]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono tabular-nums tracking-tight">
                    {CARD_PROFILE.phoneDisplay}
                  </span>
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href={CARD_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[36px] whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isDark
                        ? 'bg-white/[0.06] text-[#E4E6EB] hover:bg-white/[0.12] focus-visible:outline-[#FF7A57]'
                        : 'bg-[#EFEAE0] text-[#171614] hover:bg-[#E4DDD0] focus-visible:outline-[#B83214]'
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone', CARD_PROFILE.phoneDisplay)}
                    aria-label="Copy phone number"
                    className={`no-print inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isDark
                        ? 'text-[#9CA1AB] hover:bg-white/10 hover:text-white focus-visible:outline-[#FF7A57]'
                        : 'text-[#5E5A50] hover:bg-[#EFEAE0] hover:text-[#171614] focus-visible:outline-[#B83214]'
                    }`}
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Email Row */}
              <div className="flex items-center justify-between gap-3">
                <a
                  href={CARD_LINKS.email}
                  className={`group inline-flex min-h-[40px] items-center gap-3 rounded-md text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? 'text-[#F7F6F2] hover:text-[#FF8563] focus-visible:outline-[#FF7A57]'
                      : 'text-[#171614] hover:text-[#B83214] focus-visible:outline-[#B83214]'
                  }`}
                >
                  <Mail
                    className={`h-4 w-4 shrink-0 ${
                      isDark ? 'text-[#FF8563]' : 'text-[#B83214]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="underline decoration-current/30 underline-offset-4 group-hover:decoration-current">
                    {CARD_PROFILE.email}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', CARD_PROFILE.email)}
                  aria-label="Copy email address"
                  className={`no-print inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? 'text-[#9CA1AB] hover:bg-white/10 hover:text-white focus-visible:outline-[#FF7A57]'
                      : 'text-[#5E5A50] hover:bg-[#EFEAE0] hover:text-[#171614] focus-visible:outline-[#B83214]'
                  }`}
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Address Row */}
              <div className="flex items-start justify-between gap-3 pt-0.5">
                <a
                  href={CARD_LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex min-h-[40px] items-start gap-3 rounded-md text-xs leading-relaxed transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? 'text-[#C9CDD6] hover:text-white focus-visible:outline-[#FF7A57]'
                      : 'text-[#4B473F] hover:text-[#171614] focus-visible:outline-[#B83214]'
                  }`}
                >
                  <MapPin
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isDark ? 'text-[#FF8563]' : 'text-[#B83214]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="group-hover:underline group-hover:underline-offset-4">
                    {CARD_PROFILE.address}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Landscape Column: Hyperlinked Services */}
          <div className="col-span-6 flex flex-col justify-between p-8 lg:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <a
                  href="#services"
                  className={`text-xs font-semibold tracking-wide transition-colors hover:underline hover:underline-offset-4 ${
                    isDark ? 'text-[#B8BCC6]' : 'text-[#545047]'
                  }`}
                >
                  Services We Provide
                </a>
                <a
                  href={CARD_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1 text-xs font-medium transition-colors hover:underline hover:underline-offset-4 ${
                    isDark ? 'text-[#FF8563]' : 'text-[#B83214]'
                  }`}
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Services We Provide — each individually hyperlinked */}
              <ul
                className={`mt-5 divide-y ${
                  isDark ? 'divide-white/10' : 'divide-[#E6DFD1]'
                }`}
              >
                {SERVICES.map((service) => (
                  <li
                    key={service.id}
                    className="flex items-center justify-between gap-3 py-3.5"
                  >
                    <a
                      href={service.mailtoHref}
                      className={`group flex min-w-0 flex-1 items-baseline gap-3 rounded-sm py-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isDark
                          ? 'hover:text-[#FF8563] focus-visible:outline-[#FF7A57]'
                          : 'hover:text-[#B83214] focus-visible:outline-[#B83214]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isDark ? 'text-[#8D929D]' : 'text-[#6A655A]'
                        }`}
                      >
                        {service.index}.
                      </span>
                      <span className="truncate text-sm font-medium group-hover:underline group-hover:underline-offset-4">
                        {service.title}
                      </span>
                    </a>

                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={service.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`WhatsApp about ${service.title}`}
                        className={`whitespace-nowrap text-[11px] font-medium transition-colors duration-150 hover:underline hover:underline-offset-4 ${
                          isDark
                            ? 'text-[#9CA1AB] hover:text-white'
                            : 'text-[#5E5A50] hover:text-[#171614]'
                        }`}
                      >
                        Chat
                      </a>
                      <span
                        aria-hidden="true"
                        className={isDark ? 'text-white/20' : 'text-[#171614]/20'}
                      >
                        /
                      </span>
                      <a
                        href={service.mailtoHref}
                        title={`Email about ${service.title}`}
                        className={`inline-flex items-center gap-0.5 whitespace-nowrap text-[11px] font-medium transition-colors duration-150 hover:underline hover:underline-offset-4 ${
                          isDark
                            ? 'text-[#FF8563] hover:text-[#FFA38A]'
                            : 'text-[#B83214] hover:text-[#8E240C]'
                        }`}
                      >
                        <span>Email</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Quick Action Strip */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${
                isDark ? 'border-white/10' : 'border-[#E6DFD1]'
              }`}
            >
              <div className="flex items-center gap-3">
                <a
                  href={CARD_LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? 'bg-[#E85026] text-white hover:bg-[#D1421B] focus-visible:outline-[#FF7A57]'
                      : 'bg-[#171614] text-[#FBF8F1] hover:bg-[#B83214] focus-visible:outline-[#171614]'
                  }`}
                >
                  <span>View Our Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={vCardUri}
                  download="Nayan_Bhatt_InfluRunner.vcf"
                  className={`inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark
                      ? 'border-white/15 text-[#E4E6EB] hover:border-white/40 hover:text-white focus-visible:outline-[#FF7A57]'
                      : 'border-[#D5CCB9] bg-[#F4EFE4] text-[#171614] hover:border-[#171614] focus-visible:outline-[#171614]'
                  }`}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save Contact</span>
                </a>
              </div>

              <div className="flex items-center gap-4 text-right">
                <a
                  href={CARD_LINKS.tel}
                  className={`whitespace-nowrap font-mono text-xs font-medium tabular-nums transition-colors hover:underline hover:underline-offset-4 ${
                    isDark ? 'text-[#E4E6EB] hover:text-white' : 'text-[#171614]'
                  }`}
                >
                  Call Direct
                </a>
                <a
                  href={CARD_LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`whitespace-nowrap text-xs font-medium transition-colors hover:underline hover:underline-offset-4 ${
                    isDark
                      ? 'text-[#9CA1AB] hover:text-white'
                      : 'text-[#5E5A50] hover:text-[#171614]'
                  }`}
                >
                  Open Directions
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>

      <p className="no-print mt-2 text-center text-xs text-[#62666E] md:hidden">
        Swipe horizontally to view the full landscape card, or tap any detail to launch its link.
      </p>
    </section>
  );
}
