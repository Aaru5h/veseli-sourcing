export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  rtl?: boolean;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "sq", name: "Albanian", nativeName: "Shqip" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "it", name: "Italian", nativeName: "Italiano" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands" },
  { code: "pl", name: "Polish", nativeName: "Polski" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe" },
  { code: "ro", name: "Romanian", nativeName: "Română" },
  { code: "cs", name: "Czech", nativeName: "Čeština" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά" },
  { code: "sv", name: "Swedish", nativeName: "Svenska" },
  { code: "da", name: "Danish", nativeName: "Dansk" },
  { code: "no", name: "Norwegian", nativeName: "Norsk" },
  { code: "fi", name: "Finnish", nativeName: "Suomi" },
  { code: "hu", name: "Hungarian", nativeName: "Magyar" },
  { code: "bg", name: "Bulgarian", nativeName: "Български" },
  { code: "hr", name: "Croatian", nativeName: "Hrvatski" },
  { code: "sr", name: "Serbian", nativeName: "Српски" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "ar", name: "Arabic", nativeName: "العربية", rtl: true },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "zh-CN", name: "Chinese (Simplified)", nativeName: "简体中文" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "ko", name: "Korean", nativeName: "한국어" },
];

export interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  description: string;
  cta: string;
  defaultRole: string;
  highlights: string[];
  deliverables: string[];
  typicalTimeline: string;
}

export interface TranslationContent {
  nav: {
    about: string;
    services: string;
    approach: string;
    contact: string;
    connect: string;
    menuLabel: string;
    searchLanguage: string;
    translating: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    foot1: string;
    foot2: string;
    foot3: string;
  };
  about: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    intro: string;
  };
  servicesSection: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    viewDetails: string;
    modalDeliverables: string;
    modalHighlights: string;
    modalTimeline: string;
    modalCta: string;
    backToAll: string;
    fullPage: string;
    items: ServiceItem[];
  };
  opportunities: {
    eyebrow: string;
    title: string;
    buyers: {
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
      roleValue: string;
    };
    partners: {
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
      roleValue: string;
    };
  };
  approach: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: {
      num: string;
      title: string;
      description: string;
    }[];
  };
  band: {
    title: string;
    description: string;
    cta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    responsePromise: string;
    directTitle: string;
    directEmailLabel: string;
    directRegionLabel: string;
    directRegionValue: string;
    form: {
      roleLabel: string;
      rolePlaceholder: string;
      roles: string[];
      serviceLabel: string;
      serviceAny: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      regionLabel: string;
      regionPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      errorGeneric: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      sendAnother: string;
    };
  };
  footer: {
    copyright: string;
    tagline: string;
    imprint: string;
    privacy: string;
  };
  legal: {
    backHome: string;
    imprintTitle: string;
    imprintSubtitle: string;
    privacyTitle: string;
    privacySubtitle: string;
  };
}

export const SOURCE_CONTENT: TranslationContent = {
  nav: {
    about: "About Us",
    services: "Our Services",
    approach: "How We Work",
    contact: "Contact",
    connect: "LET'S CONNECT ↗",
    menuLabel: "Toggle menu",
    searchLanguage: "Search language...",
    translating: "Translating...",
  },
  hero: {
    eyebrow: "International B2B Sourcing & Partnerships",
    titleLine1: "Whatever your business needs.",
    titleAccent: "We find a way.",
    subtitle:
      "From products and manufacturers to specialized contractors and new markets. We explore the possibilities, identify the right partners and help move your business forward.",
    ctaPrimary: "TELL US WHAT YOU NEED ↗",
    ctaSecondary: "BECOME A PARTNER",
    foot1: "Across industries",
    foot2: "Across borders",
    foot3: "Built around your needs",
  },
  about: {
    eyebrow: "Who we are",
    titleLine1: "We don’t start with what we sell.",
    titleLine2: "We start with what you need.",
    intro:
      "Your business has needs. The world has possibilities. We connect the two. Rather than limiting our search to a fixed catalogue or industry, we start with your requirements and explore suitable commercial solutions — from sourcing and manufacturing to sales opportunities and project partnerships.",
  },
  servicesSection: {
    eyebrow: "What we do",
    titleLine1: "One point of contact.",
    titleLine2: "Endless possibilities.",
    viewDetails: "VIEW SCOPE",
    modalDeliverables: "What we handle",
    modalHighlights: "Typical focus areas",
    modalTimeline: "Typical initial shortlist",
    modalCta: "START INQUIRY FOR THIS SERVICE ↗",
    backToAll: "← Back to all services",
    fullPage: "Full page",
    items: [
      {
        slug: "products-materials",
        num: "01 / PRODUCTS & MATERIALS",
        title: "Find what you need.",
        description:
          "Packaging, building materials, industrial components, equipment and everyday business supplies. We identify potential sources based on your specifications.",
        cta: "DISCUSS YOUR REQUIREMENTS ↗",
        defaultRole: "Buyer / Importer",
        highlights: [
          "Building & construction materials",
          "Custom & standard packaging",
          "Industrial components & tools",
          "Commercial & operational supplies",
        ],
        deliverables: [
          "Specification-based supplier research",
          "Shortlist of vetted manufacturers & wholesalers",
          "Sample & quotation coordination",
          "Cross-border logistics introductions",
        ],
        typicalTimeline: "5–10 business days",
      },
      {
        slug: "manufacturing-supply",
        num: "02 / MANUFACTURING & SUPPLY",
        title: "Find who can make it.",
        description:
          "Custom production, private label, alternative suppliers and manufacturing partners. We help you explore the right production capabilities.",
        cta: "DISCUSS YOUR REQUIREMENTS ↗",
        defaultRole: "Buyer / Importer",
        highlights: [
          "Private label & OEM production",
          "Alternative & backup supply chains",
          "Small-batch to industrial scale",
          "European & international factories",
        ],
        deliverables: [
          "Production capability & MOQ matching",
          "Factory outreach & technical alignment",
          "Commercial terms & lead-time comparison",
          "Direct introduction to decision-makers",
        ],
        typicalTimeline: "7–14 business days",
      },
      {
        slug: "construction-projects",
        num: "03 / CONSTRUCTION & PROJECTS",
        title: "Find the right expertise.",
        description:
          "Independent specialist contractors and project partners, including outdoor works, paving and flooring. We help identify suitable businesses for your project.",
        cta: "DISCUSS YOUR REQUIREMENTS ↗",
        defaultRole: "Construction Company",
        highlights: [
          "Flooring, parquet, laminate & vinyl",
          "Outdoor works, paving & landscaping",
          "Renovation & structural trades",
          "Subcontractor & project team sourcing",
        ],
        deliverables: [
          "Trade & capacity verification",
          "Regional & cross-border partner matching",
          "Project scope & availability alignment",
          "Ongoing partnership facilitation",
        ],
        typicalTimeline: "3–7 business days",
      },
      {
        slug: "international-trade",
        num: "04 / INTERNATIONAL TRADE",
        title: "Find your next market.",
        description:
          "For manufacturers and suppliers looking to reach new buyers, importers, wholesalers and distribution partners across borders.",
        cta: "DISCUSS YOUR REQUIREMENTS ↗",
        defaultRole: "Manufacturer / Supplier",
        highlights: [
          "DACH & European market entry",
          "Importers & regional wholesalers",
          "B2B distribution partnerships",
          "Cross-border commercial representation",
        ],
        deliverables: [
          "Target buyer & distributor mapping",
          "Qualified commercial introductions",
          "Market fit & positioning feedback",
          "Deal-flow & negotiation support",
        ],
        typicalTimeline: "10–15 business days",
      },
      {
        slug: "tailored-solutions",
        num: "05 / TAILORED BUSINESS SOLUTIONS",
        title: "Beyond the catalogue.",
        description:
          "A difficult requirement, an unusual product or a missing business partner? Tell us what you need. We assess each inquiry individually and explore possible solutions.",
        cta: "DISCUSS YOUR REQUIREMENTS ↗",
        defaultRole: "Other Business Inquiry",
        highlights: [
          "Hard-to-find & niche products",
          "Multi-party project structuring",
          "Custom B2B matchmaking",
          "Ad-hoc commercial problem solving",
        ],
        deliverables: [
          "Individual feasibility assessment",
          "Bespoke partner & market search",
          "Structured commercial options",
          "Dedicated point of contact",
        ],
        typicalTimeline: "Custom per inquiry",
      },
    ],
  },
  opportunities: {
    eyebrow: "Two sides. One connection.",
    title: "Where needs meet opportunities.",
    buyers: {
      eyebrow: "FOR BUYERS & PROJECT TEAMS",
      title: "I’m looking for something.",
      description:
        "Tell us what your business needs — a product, a manufacturer, a supplier or a specialist partner.",
      cta: "SUBMIT A REQUIREMENT ↗",
      roleValue: "Buyer / Importer",
    },
    partners: {
      eyebrow: "FOR MANUFACTURERS & PARTNERS",
      title: "I want to expand my business.",
      description:
        "Tell us what you produce or what your company can offer. Let’s explore new customers, projects and markets.",
      cta: "BECOME A PARTNER ↗",
      roleValue: "Manufacturer / Supplier",
    },
  },
  approach: {
    eyebrow: "Our approach",
    title: "Simple. Focused. Connected.",
    intro:
      "Every partnership begins with understanding the requirement and finding the right fit.",
    steps: [
      {
        num: "01",
        title: "Understand",
        description: "We clarify the product, project or commercial opportunity.",
      },
      {
        num: "02",
        title: "Identify",
        description:
          "We research and shortlist relevant suppliers or specialist partners.",
      },
      {
        num: "03",
        title: "Connect",
        description:
          "We introduce the parties and support commercial discussions.",
      },
      {
        num: "04",
        title: "Develop",
        description:
          "We help turn introductions into long-term business relationships.",
      },
    ],
  },
  band: {
    title: "Don’t see what you’re looking for?",
    description:
      "Our capabilities are not limited to the services listed. Tell us what your business needs, and we’ll explore the possibilities.",
    cta: "START A CONVERSATION ↗",
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Let's build the next connection.",
    description:
      "Manufacturers, buyers, construction firms and independent contractors — we'd like to hear from you.",
    responsePromise:
      "We review every inquiry individually and respond within 1–2 business days.",
    directTitle: "Direct Coordination",
    directEmailLabel: "Inquiries",
    directRegionLabel: "Focus Regions",
    directRegionValue: "Germany · Europe · International",
    form: {
      roleLabel: "I am a...",
      rolePlaceholder: "Select an option",
      roles: [
        "Manufacturer / Supplier",
        "Buyer / Importer",
        "Construction Company",
        "Contractor / Project Partner",
        "Other Business Inquiry",
      ],
      serviceLabel: "Area of Interest (optional)",
      serviceAny: "General / Multiple Services",
      nameLabel: "Name / Company",
      namePlaceholder: "Your name or company",
      emailLabel: "Business Email",
      emailPlaceholder: "name@company.com",
      phoneLabel: "Phone / WhatsApp (optional)",
      phonePlaceholder: "+49 ...",
      regionLabel: "Target Market / Location (optional)",
      regionPlaceholder: "e.g. Germany, DACH, EU",
      messageLabel: "Your Message",
      messagePlaceholder:
        "Tell us about your request, specifications, or capabilities...",
      submit: "SEND INQUIRY ↗",
      submitting: "SENDING INQUIRY...",
      errorGeneric: "Please check your details and try again.",
      successTitle: "Inquiry received.",
      successBody:
        "Thank you for reaching out to Veseli Sourcing. We have logged your request and will get back to you shortly.",
      referenceLabel: "Reference ID",
      sendAnother: "Submit another inquiry",
    },
  },
  footer: {
    copyright: "© 2026 Veseli Sourcing",
    tagline: "Global Sourcing · Business Solutions",
    imprint: "Imprint",
    privacy: "Privacy Policy",
  },
  legal: {
    backHome: "← Back to Veseli Sourcing",
    imprintTitle: "Imprint / Legal Notice",
    imprintSubtitle:
      "Company & regulatory details template — complete with registered business details before going live.",
    privacyTitle: "Privacy Policy",
    privacySubtitle:
      "Data protection overview for business inquiries (GDPR-ready template).",
  },
};
