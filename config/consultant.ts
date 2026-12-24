export interface ConsultantConfig {
  slug: string;
  name: string;
  organization: string;
  domain: string;
  siteUrl: string;
  mainWebsiteUrl: string;
  source: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  metadata: {
    title: string;
    description: string;
  };
  copy: {
    eyebrow: string;
    heroLeadBefore: string;
    heroHighlightOne: string;
    heroLeadMiddle: string;
    heroHighlightTwo: string;
    heroDescription: string;
  };
}

/**
 * Central consultant configuration for NexHouz enquiry portals.
 * Swap or parameterize this profile when creating portals for Kusum or Cecil.
 */
export const consultantConfig: ConsultantConfig = {
  slug: 'lavanya',
  name: 'Lavanya',
  organization: 'NexHouz',
  domain: 'lavanya.nexhouz.com',
  siteUrl: 'https://lavanya.nexhouz.com',
  mainWebsiteUrl: 'https://nexhouz.com/',
  source: 'lavanya.nexhouz.com',
  logo: {
    src: '/images/nexhouz-logo.png',
    alt: 'NexHouz',
    width: 1385,
    height: 624,
  },
  metadata: {
    title: 'Lavanya | NexHouz Property Enquiry',
    description:
      'Explore property opportunities with Lavanya at NexHouz and submit your requirements for personalized guidance.',
  },
  copy: {
    eyebrow: 'NEXHOUZ · LAVANYA PROPERTY ENQUIRIES',
    heroLeadBefore: 'Let’s find the right ',
    heroHighlightOne: 'NexHouz',
    heroLeadMiddle: ' property ',
    heroHighlightTwo: 'for you.',
    heroDescription:
      'Looking for your next home or investment in Hyderabad? Share a few details with Lavanya at NexHouz and our team will help you explore suitable options.',
  },
};
