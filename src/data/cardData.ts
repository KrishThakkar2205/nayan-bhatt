export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortSummary: string;
  deliverables: string;
  mailtoHref: string;
  whatsappHref: string;
}

export const CARD_PROFILE = {
  name: 'Nayan Bhatt',
  role: 'Founder & Lead',
  company: 'InfluRunner',
  tagline: 'Where creators, run the show',
  phoneDisplay: '+91 9898826338',
  phoneRaw: '+919898826338',
  whatsappNumber: '919898826338',
  email: 'business@influrunner.com',
  address:
    'C-722 Siddhivinayak Towers, Near Kataria Building, Off SG Highway, Makarba, Ahmedabad',
  shortAddress: 'C-722 Siddhivinayak Towers, SG Highway, Makarba, Ahmedabad',
  cityRegion: 'Ahmedabad, Gujarat · India',
  studioImage: '/src/assets/images/influrunner_studio_scene_1797478068816.jpg',
} as const;

export const CARD_LINKS = {
  tel: `tel:${CARD_PROFILE.phoneRaw}`,
  whatsapp: `https://wa.me/${CARD_PROFILE.whatsappNumber}?text=${encodeURIComponent(
    'Hi Nayan, reaching out via your InfluRunner digital card.'
  )}`,
  email: `mailto:${CARD_PROFILE.email}?subject=${encodeURIComponent(
    'Business Inquiry — InfluRunner'
  )}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'C-722 Siddhivinayak Towers, Near Kataria Building, Off SG Highway, Makarba, Ahmedabad'
  )}`,
  portfolio: 'https://portfolio.influrunner.com/work',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media-handling',
    index: '01',
    title: 'Social Media Handling',
    shortSummary:
      'End-to-end channel management, content calendars, publishing cadence, and community engagement across platforms.',
    deliverables: 'Content calendars · Channel ops · Community growth',
    mailtoHref: `mailto:${CARD_PROFILE.email}?subject=${encodeURIComponent(
      'Inquiry: Social Media Handling — InfluRunner'
    )}`,
    whatsappHref: `https://wa.me/${CARD_PROFILE.whatsappNumber}?text=${encodeURIComponent(
      'Hi Nayan, I would like to discuss Social Media Handling with InfluRunner.'
    )}`,
  },
  {
    id: 'influencer-marketing',
    index: '02',
    title: 'Influencer Marketing',
    shortSummary:
      'Creator casting, brand-to-creator matchmaking, campaign scripting, and full rollout management where creators run the show.',
    deliverables: 'Creator casting · Partnerships · Campaign execution',
    mailtoHref: `mailto:${CARD_PROFILE.email}?subject=${encodeURIComponent(
      'Inquiry: Influencer Marketing — InfluRunner'
    )}`,
    whatsappHref: `https://wa.me/${CARD_PROFILE.whatsappNumber}?text=${encodeURIComponent(
      'Hi Nayan, I would like to plan an Influencer Marketing campaign with InfluRunner.'
    )}`,
  },
  {
    id: 'performance-marketing',
    index: '03',
    title: 'Performance Marketing',
    shortSummary:
      'Conversion-engineered paid media buying, creator ad whitelisting, and ROI-tracked funnel scaling.',
    deliverables: 'Paid social · Funnel optimization · ROAS scaling',
    mailtoHref: `mailto:${CARD_PROFILE.email}?subject=${encodeURIComponent(
      'Inquiry: Performance Marketing — InfluRunner'
    )}`,
    whatsappHref: `https://wa.me/${CARD_PROFILE.whatsappNumber}?text=${encodeURIComponent(
      'Hi Nayan, I want to explore Performance Marketing with InfluRunner.'
    )}`,
  },
  {
    id: 'digital-marketing',
    index: '04',
    title: 'Digital Marketing',
    shortSummary:
      'Integrated online brand growth spanning search visibility, creative strategy, and multi-channel audience acquisition.',
    deliverables: 'Brand strategy · Multi-channel growth · Analytics',
    mailtoHref: `mailto:${CARD_PROFILE.email}?subject=${encodeURIComponent(
      'Inquiry: Digital Marketing — InfluRunner'
    )}`,
    whatsappHref: `https://wa.me/${CARD_PROFILE.whatsappNumber}?text=${encodeURIComponent(
      'Hi Nayan, I would like to discuss Digital Marketing with InfluRunner.'
    )}`,
  },
];

export function buildVCardString(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Bhatt;Nayan;;;',
    `FN:${CARD_PROFILE.name}`,
    `ORG:${CARD_PROFILE.company}`,
    `TITLE:${CARD_PROFILE.role} — ${CARD_PROFILE.tagline}`,
    `TEL;TYPE=CELL,VOICE:${CARD_PROFILE.phoneRaw}`,
    `EMAIL;TYPE=WORK,INTERNET:${CARD_PROFILE.email}`,
    `URL:${CARD_LINKS.portfolio}`,
    `ADR;TYPE=WORK:;;C-722 Siddhivinayak Towers, Near Kataria Building, Off SG Highway, Makarba;Ahmedabad;Gujarat;;India`,
    `NOTE:${CARD_PROFILE.tagline} | Services: Social Media Handling, Influencer Marketing, Performance Marketing, Digital Marketing.`,
    'END:VCARD',
  ].join('\r\n');
}

export function buildVCardDataUri(): string {
  return `data:text/vcard;charset=utf-8,${encodeURIComponent(buildVCardString())}`;
}
