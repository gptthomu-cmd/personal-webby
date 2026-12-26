export type Locale = "en" | "ml";

export const SITE_LINKS = {
  canonicalDomain: "https://georgesthomas.in",
  secondaryDomain: "georgesthomas.com",
  email: "georgesthomasnedumpurath@gmail.com",
  location: "Thodupuzha, Kerala, India",
  chargeHub: {
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Nedumpurath+Towers+Thodupuzha+Kerala+India",
    plugShare: "https://www.plugshare.com/",
    website: "https://charge.nktgroup.in",
  },
  nktGroup: {
    website: "https://nktgroup.in",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Nedumpurath+Towers+Thodupuzha+Kerala+India",
  },
  socials: {
    linkedin: "https://in.linkedin.com/in/george-s-thomas-a64b91405",
    instagram: "https://www.instagram.com/george.s.thomas/",
    youtube: "https://www.youtube.com/@thomudidnot",
    facebook: "https://m.facebook.com/profile.php?id=100016635937972",
  },
} as const;

export interface VentureItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  featured?: boolean;
  specs?: string[];
  details: {
    overview: string;
    location: string;
    highlights: string[];
  };
  actions: { label: string; href: string }[];
}

export interface SystemItem {
  id: string;
  name: string;
  status: "BUILDING" | "ACTIVE" | "IN PROGRESS" | "PLANNED";
  description: string;
  tags: string[];
}

export interface SiteDictionary {
  nav: {
    brand: string;
    links: {
      home: string;
      about: string;
      world: string;
      projects: string;
      ventures: string;
      explore: string;
      systems: string;
      lab: string;
      now: string;
      contact: string;
    };
    locationPill: string;
    cta: string;
    langToggle: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    philosophy: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
  };
  roots: {
    chapter: string;
    title: string;
    body: string;
    tribute: string;
  };
  ventures: {
    chapter: string;
    title: string;
    intro: string;
    inspectLabel: string;
    drawerOverview: string;
    drawerLocation: string;
    drawerHighlights: string;
    items: VentureItem[];
  };
  systems: {
    chapter: string;
    title: string;
    intro: string;
    allProjectsCta: string;
    aiCoreCta: string;
    items: SystemItem[];
  };
  lab: {
    chapter: string;
    title: string;
    intro: string;
    cards: { title: string; description: string; tools: string[] }[];
    tabNow: string;
    tabSetup: string;
    changelog: { date: string; title: string; detail: string }[];
    setupShelf: { category: string; items: string[] }[];
  };
  timeline: {
    chapter: string;
    title: string;
    milestones: { year: string; title: string; detail: string }[];
    principlesTitle: string;
    principles: { index: string; title: string; description: string }[];
  };
  contact: {
    chapter: string;
    headline: string;
    emailLabel: string;
    copyButton: string;
    copiedToast: string;
    locationLabel: string;
    socialsLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      categoryLabel: string;
      categories: string[];
      messageLabel: string;
      messagePlaceholder: string;
      consentText: string;
      privacyLinkText: string;
      submit: string;
      submitting: string;
      successMessage: string;
      consentError: string;
    };
  };
  footer: {
    privacy: string;
    llms: string;
    copyright: string;
  };
  privacyPage: {
    eyebrow: string;
    title: string;
    lastUpdated: string;
    backHome: string;
    sections: { heading: string; body: string }[];
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteDictionary> = {
  en: {
    nav: {
      brand: "George S. Thomas",
      links: {
        home: "Home",
        about: "About",
        world: "My World",
        projects: "Projects",
        ventures: "Ventures",
        explore: "Explore",
        systems: "Systems",
        lab: "Lab",
        now: "Now",
        contact: "Contact",
      },
      locationPill: "Thodupuzha, IN",
      cta: "Get in Touch",
      langToggle: "മലയാളം",
    },
    hero: {
      eyebrow: "Managing Director, Nedumpurath Group · Systems Builder · Creator",
      headline: "George S. Thomas (Thomu)",
      subheadline:
        "Based in Thodupuzha, Kerala. Building compounding systems across business, technology, and digital media.",
      philosophy: "Dream in mind → Work in silence → Build with purpose → Leave a legacy.",
      primaryCta: "Explore Ventures",
      secondaryCta: "Systems & Lab",
      scrollCue: "SCROLL",
    },
    roots: {
      chapter: "ROOTS & LEGACY",
      title: "Foundation & Family Heritage",
      body: "Everything I build stands on the foundation laid by my grandfather, N.K. Thomas, who established the Nedumpurath Group in Thodupuzha. Rooted in the Nedumpurath and Kuzhalnadan families of Kerala, my goal is to carry that legacy forward—honoring its values while adapting it for the next generation.",
      tribute: "In loving memory of my parents, Saji Thomas and Mini Abraham.",
    },
    ventures: {
      chapter: "01 / VENTURES",
      title: "Nedumpurath Group (NKT Group)",
      intro:
        "A multi-vertical enterprise in Thodupuzha founded by N.K. Thomas, evolving from legacy retail and commercial real estate into public EV fast-charging infrastructure.",
      inspectLabel: "Details",
      drawerOverview: "Overview",
      drawerLocation: "Location",
      drawerHighlights: "Key Highlights",
      items: [
        {
          id: "nkt-charge-hub",
          name: "NKT Charge Hub",
          badge: "LIVE • EV INFRASTRUCTURE",
          featured: true,
          description:
            "90 kW dual-gun CCS2 DC fast charging station + 3.3 kW 16A AC charging point at Nedumpurath Towers, operated in partnership with IonGrid Energy Solutions on OCPP 1.6J/2.0.1 standards.",
          specs: ["90 kW DC Fast", "Dual-Gun CCS2", "3.3 kW AC", "IonGrid Network"],
          details: {
            overview:
              "Public high-speed electric vehicle charging hub built for reliability in central Thodupuzha, supporting simultaneous dual-gun CCS2 DC fast charging and 3.3 kW AC charging.",
            location: "Nedumpurath Towers, Thodupuzha City Centre (opposite Josco Jewellery)",
            highlights: [
              "90 kW dual-gun CCS2 DC fast charger + 3.3 kW 16A AC point",
              "Operated in partnership with IonGrid Energy Solutions",
              "Built on OCPP 1.6J / 2.0.1 open charging standards",
            ],
          },
          actions: [
            { label: "Google Maps Directions", href: SITE_LINKS.chargeHub.googleMaps },
            { label: "PlugShare Listing", href: SITE_LINKS.chargeHub.plugShare },
            { label: "charge.nktgroup.in", href: SITE_LINKS.chargeHub.website },
          ],
        },
        {
          id: "nedumpurath-towers",
          name: "Nedumpurath Towers",
          badge: "COMMERCIAL PROPERTY",
          description:
            "Commercial complex along Idukki Road in Thodupuzha City Centre, opposite Josco Jewellery — housing commercial offices, retail spaces, and NKT Charge Hub.",
          details: {
            overview:
              "Flagship commercial property asset on Idukki Road in the heart of Thodupuzha, housing financial and institutional offices alongside public EV fast-charging infrastructure.",
            location: "Idukki Road, Thodupuzha City Centre, opposite Josco Jewellery, Kerala",
            highlights: [
              "Prime Idukki Road commercial accessibility",
              "Hosts commercial offices, retail storefronts, and NKT Charge Hub",
              "Long-term infrastructure stewardship",
            ],
          },
          actions: [
            { label: "nktgroup.in", href: SITE_LINKS.nktGroup.website },
            { label: "Google Maps", href: SITE_LINKS.nktGroup.googleMaps },
          ],
        },
        {
          id: "nkt-vessels-house",
          name: "NKT Vessels House",
          badge: "LEGACY RETAIL",
          description:
            "Long-standing retail establishment on Market Road, Thodupuzha — specializing in traditional and modern cookware, brass vessels, metalware, and home appliances.",
          details: {
            overview:
              "The foundational retail business of Nedumpurath Group on Market Road, Thodupuzha, serving households and commercial customers with decades of community trust.",
            location: "Market Road, Thodupuzha, Idukki District, Kerala, India",
            highlights: [
              "Decades of local retail presence and customer trust",
              "Traditional & modern cookware, brass vessels, metalware, and home appliances",
              "Cornerstone of Nedumpurath Group",
            ],
          },
          actions: [{ label: "nktgroup.in", href: SITE_LINKS.nktGroup.website }],
        },
        {
          id: "thomonson-warehouse",
          name: "Thomonson Warehouse",
          badge: "LOGISTICS & STORAGE",
          description:
            "Commercial warehousing and operational storage supporting regional business needs.",
          details: {
            overview:
              "Dedicated commercial storage and logistics facility supporting regional inventory and enterprise operations.",
            location: "Thodupuzha Region, Kerala, India",
            highlights: [
              "Structured commercial warehousing",
              "Regional operational support",
              "Scalable storage infrastructure",
            ],
          },
          actions: [{ label: "Inquire", href: "#contact" }],
        },
      ],
    },
    systems: {
      chapter: "02 / SYSTEMS & ENGINEERING",
      title: "Private Infrastructure & Software",
      intro:
        "Local-first operating systems, zero-trust encrypted self-hosting, and human-in-the-loop AI workflows.",
      allProjectsCta: "All Projects",
      aiCoreCta: "AI Core",
      items: [
        {
          id: "thomu-os",
          name: "THOMU OS & nkt-fin-os",
          status: "BUILDING",
          description:
            "Private self-hosted Personal & Business Financial OS merged with a Second Brain (double-entry immutable ledgers, Five Pockets cash-flow architecture, AI CFO analytics, strict human sign-off for financial decisions).",
          tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Obsidian"],
        },
        {
          id: "homelab",
          name: "24/7 Self-Hosted Homelab",
          status: "ACTIVE",
          description:
            "Ubuntu Server 24.04 LTS node (Lenovo ThinkCentre M920q) running Docker, Ollama, Open WebUI, n8n, Tailscale, and Cloudflare Tunnels with zero public port forwarding.",
          tags: ["Ubuntu Server", "Docker", "Tailscale", "Ollama", "n8n"],
        },
        {
          id: "ev-telemetry",
          name: "Business Automation & EV Telemetry",
          status: "IN PROGRESS",
          description:
            "Unified WhatsApp Business AI routing, OCPI integration planning, and group operational dashboards for NKT Charge Hub and NKT Group.",
          tags: ["OCPP / OCPI", "n8n", "MCP", "Supabase"],
        },
        {
          id: "silent-nas",
          name: "Private Cloud & Silent NAS Architecture",
          status: "PLANNED",
          description:
            "Two-tier silent storage combining 24/7 NVMe hot tiers with Wake-on-Demand cold storage via MergerFS, SnapRAID, and WireGuard.",
          tags: ["Linux", "MergerFS", "SnapRAID", "WireGuard"],
        },
      ],
    },
    lab: {
      chapter: "03 / CREATIVE LAB & STACK",
      title: "Visuals, Hardware & Active Builds",
      intro:
        "Where visual storytelling, physical 3D fabrication, and electric mobility engineering converge.",
      cards: [
        {
          title: "VFX & Cinematography",
          description:
            "Motion tracking, compositing, rotoscoping, and 3D integration using After Effects, Blender, and DaVinci Resolve.",
          tools: ["After Effects", "Blender", "DaVinci Resolve"],
        },
        {
          title: "3D Printing & Prototyping",
          description:
            "Designing and printing custom homelab mounts, functional enclosures, and creator hardware accessories.",
          tools: ["CAD", "Additive Fabrication", "Enclosures"],
        },
        {
          title: "EV & Mobility Ecosystem",
          description:
            "Tracking next-gen electric vehicles, DC fast-charging architecture, and Kerala's EV infrastructure.",
          tools: ["CCS2 DC", "OCPP 2.0.1", "Grid Telemetry"],
        },
      ],
      tabNow: "Now & Changelog",
      tabSetup: "Setup Shelf",
      changelog: [
        {
          date: "Dec 2026",
          title: "Launching georgesthomas.in flagship",
          detail: "Unified personal, business, and systems headquarters with Three.js and bilingual EN/ML support.",
        },
        {
          date: "Nov 2026",
          title: "Ubuntu 24.04 Docker & local AI homelab live",
          detail: "Lenovo ThinkCentre M920q running Ollama, Open WebUI, n8n, and Tailscale zero-trust mesh.",
        },
        {
          date: "Mar 2026",
          title: "NKT Charge Hub 90 kW DC station launched in Thodupuzha",
          detail: "Dual-gun CCS2 fast charging + 3.3 kW AC at Nedumpurath Towers on the IonGrid network.",
        },
      ],
      setupShelf: [
        {
          category: "Workstation",
          items: ["Primary Desktop & Display Rig", "Color-Calibrated Editing Monitor", "Custom 3D-Printed Desk Mounts"],
        },
        {
          category: "Homelab Server",
          items: ["Lenovo ThinkCentre M920q", "Ubuntu Server 24.04 LTS", "Docker + Tailscale + Cloudflare Tunnels"],
        },
        {
          category: "Dev Stack",
          items: ["Next.js 16 + TypeScript", "FastAPI + PostgreSQL", "Ollama + Open WebUI + n8n"],
        },
        {
          category: "Creative / VFX Tools",
          items: ["Adobe After Effects", "Blender 3D", "DaVinci Resolve"],
        },
      ],
    },
    timeline: {
      chapter: "04 / JOURNEY & PRINCIPLES",
      title: "Trajectory & Operating Code",
      milestones: [
        {
          year: "Legacy",
          title: "Foundation by N.K. Thomas",
          detail: "Establishment of the family enterprise in Thodupuzha, rooted in retail trust and commercial real estate.",
        },
        {
          year: "2026",
          title: "NKT Charge Hub & Private Systems",
          detail: "Launched NKT Charge Hub (90 kW CCS2 DC fast charger) and built the self-hosted Ubuntu/Docker homelab & nkt-fin-os architecture.",
        },
        {
          year: "2027–2029",
          title: "Compounding Ecosystem Scale",
          detail: "Scaling Nedumpurath Group digital operations, OCPI/EV telemetry, and the unified THOMU Digital Ecosystem.",
        },
      ],
      principlesTitle: "Operating Principles",
      principles: [
        {
          index: "01",
          title: "Build Compounding Systems",
          description:
            "Execute one flagship system at a time across business, finance, knowledge, and software.",
        },
        {
          index: "02",
          title: "Local-First & Private by Default",
          description:
            "Own your data, run zero-trust encrypted mesh networks, and avoid unnecessary vendor lock-in.",
        },
        {
          index: "03",
          title: "Deterministic First, AI Where It Counts",
          description:
            "Never use AI where deterministic software is more reliable; AI analyzes and recommends, humans approve.",
        },
      ],
    },
    contact: {
      chapter: "05 / CONTACT",
      headline:
        "Open to EV infrastructure partnerships, commercial inquiries, and systems engineering conversations.",
      emailLabel: "Direct Email",
      copyButton: "Copy",
      copiedToast: "Email copied to clipboard",
      locationLabel: "Base Location",
      socialsLabel: "Verified Profiles",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        emailLabel: "Email",
        emailPlaceholder: "you@domain.com",
        phoneLabel: "Phone (Optional)",
        phonePlaceholder: "+91 ...",
        categoryLabel: "Enquiry Type",
        categories: [
          "General",
          "NKT Charge Hub",
          "Nedumpurath Towers",
          "NKT Vessels House",
          "Tech & Collaboration",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Share brief context about your inquiry...",
        consentText:
          "I consent to the processing of my submitted details solely to respond to this inquiry, in accordance with the",
        privacyLinkText: "Privacy Notice",
        submit: "Send Inquiry",
        submitting: "Sending...",
        successMessage: "Inquiry received. Thank you for reaching out.",
        consentError: "Please tick the consent box to submit your inquiry.",
      },
    },
    footer: {
      privacy: "Privacy Notice",
      llms: "llms.txt",
      copyright: "© 2026 George S. Thomas · Thodupuzha, Kerala, India",
    },
    privacyPage: {
      eyebrow: "INDIA DPDPA PRIVACY NOTICE",
      title: "Privacy Notice & Data Governance",
      lastUpdated: "Last updated: December 25, 2026",
      backHome: "Back to Home",
      sections: [
        {
          heading: "1. Data Fiduciary",
          body: "This website (georgesthomas.in) is operated by George S. Thomas, Managing Director at Nedumpurath Group (NKT Group), Thodupuzha, Kerala, India. For any privacy or data governance matters, contact georgesthomasnedumpurath@gmail.com.",
        },
        {
          heading: "2. Data Collected & Cookieless Analytics",
          body: "We do not use invasive tracking cookies or advertising pixels. Public traffic metrics rely on cookieless analytics (Vercel Analytics / Cloudflare Web Analytics). Personal data is collected only when you voluntarily submit the Contact Inquiry form (Name, Email, Category, and Message).",
        },
        {
          heading: "3. Purpose Limitation & Retention",
          body: "Information submitted through the inquiry form is used exclusively to evaluate and respond to your communication. Inquiries are retained only as long as reasonably necessary for business or correspondence continuity.",
        },
        {
          heading: "4. Third-Party Processors",
          body: "This site uses trusted infrastructure processors strictly for hosting, anti-spam protection, and email delivery (Vercel, Cloudflare Turnstile when enabled, and Resend when enabled). No personal data is sold or shared with data brokers.",
        },
        {
          heading: "5. Your Rights Under India's Digital Personal Data Protection Act (DPDPA)",
          body: "As a Data Principal, you have five statutory rights: (1) Right to Access information about your personal data, (2) Right to Correction and updating of inaccurate data, (3) Right to Erasure of personal data no longer needed, (4) Right to Grievance Redressal, and (5) Right to Nominate another individual to exercise these rights in the event of incapacity or death.",
        },
        {
          heading: "6. Consent Withdrawal & Grievance Contact",
          body: "You may withdraw consent or exercise any of the above rights at any time by emailing georgesthomasnedumpurath@gmail.com with the subject line 'DPDP Data Request'. Requests are acknowledged and addressed promptly.",
        },
      ],
    },
    notFound: {
      eyebrow: "404 • NOT FOUND",
      title: "Signal outside the grid.",
      description: "The route you requested does not exist on georgesthomas.in.",
      cta: "Return Home",
    },
  },
  ml: {
    nav: {
      brand: "ജോർജ് എസ്. തോമസ്",
      links: {
        home: "ഹോം",
        about: "എന്നെക്കുറിച്ച്",
        world: "എന്റെ ലോകം",
        projects: "പ്രോജക്ടുകൾ",
        ventures: "സംരംഭങ്ങൾ",
        explore: "കൂടുതൽ",
        systems: "സിസ്റ്റംസ്",
        lab: "ലാബ്",
        now: "ഇപ്പോൾ",
        contact: "ബന്ധപ്പെടുക",
      },
      locationPill: "തൊടുപുഴ, ഇന്ത്യ",
      cta: "ബന്ധപ്പെടുക",
      langToggle: "EN",
    },
    hero: {
      eyebrow: "മാനേജിംഗ് ഡയറക്ടർ, നെടുമ്പുറത്ത് ഗ്രൂപ്പ് · സിസ്റ്റംസ് ബിൽഡർ · ക്രിയേറ്റർ",
      headline: "ജോർജ് എസ്. തോമസ് (തോമു)",
      subheadline:
        "തൊടുപുഴ, കേരളം. ബിസിനസ്സ്, സാങ്കേതികവിദ്യ, ഡിജിറ്റൽ മീഡിയ എന്നിവയിൽ ദീർഘകാല മൂല്യമുള്ള സംവിധാനങ്ങൾ നിർമ്മിക്കുന്നു.",
      philosophy: "മനസ്സിൽ സ്വപ്നം → നിശ്ശബ്ദമായി അധ്വാനം → ലക്ഷ്യബോധത്തോടെ നിർമ്മാണം → ഒരു പൈതൃകം ബാക്കിവെയ്ക്കുക.",
      primaryCta: "സംരംഭങ്ങൾ കാണുക",
      secondaryCta: "സിസ്റ്റംസ് & ലാബ്",
      scrollCue: "താഴേക്ക്",
    },
    roots: {
      chapter: "വേരുകളും പൈതൃകവും",
      title: "പൈതൃകവും കുടുംബബന്ധവും",
      body: "തൊടുപുഴയിൽ നെടുമ്പുറത്ത് ഗ്രൂപ്പിന് അടിത്തറ പാകിയ എന്റെ മുത്തച്ഛൻ എൻ.കെ. തോമസിന്റെ പാരമ്പര്യത്തിലാണ് ഇന്ന് ഞാൻ നിർമ്മിക്കുന്നതെല്ലാം നിലകൊള്ളുന്നത്. കേരളത്തിലെ നെടുമ്പുറത്ത്, കുഴൽനാടൻ കുടുംബങ്ങളുടെ മൂല്യങ്ങൾ മുറുകെപ്പിടിച്ചുകൊണ്ട് ആ പൈതൃകത്തെ പുതിയ തലമുറയിലേക്ക് നയിക്കുകയാണ് എന്റെ ലക്ഷ്യം.",
      tribute: "എന്റെ പ്രിയ മാതാപിതാക്കളായ സജി തോമസിന്റെയും മിനി എബ്രഹാമിന്റെയും സ്നേഹസ്മരണയ്ക്ക് മുന്നിൽ.",
    },
    ventures: {
      chapter: "01 / സംരംഭങ്ങൾ",
      title: "നെടുമ്പുറത്ത് ഗ്രൂപ്പ് (NKT Group)",
      intro:
        "എൻ.കെ. തോമസ് തൊടുപുഴയിൽ സ്ഥാപിച്ച ബഹുമുഖ ബിസിനസ്സ് സംരംഭം — പാരമ്പര്യ റീട്ടെയിൽ, വാണിജ്യ റിയൽ എസ്റ്റേറ്റ് എന്നിവയിൽ നിന്നും പൊതു ഇ.വി ഫാസ്റ്റ് ചാർജിംഗ് ശൃംഖലയിലേക്ക് വളരുന്നു.",
      inspectLabel: "വിശദാംശങ്ങൾ",
      drawerOverview: "അവലോകനം",
      drawerLocation: "സ്ഥലം",
      drawerHighlights: "പ്രധാന സവിശേഷതകൾ",
      items: [
        {
          id: "nkt-charge-hub",
          name: "NKT ചാർജ് ഹബ്ബ്",
          badge: "LIVE • ഇ.വി ഇൻഫ്രാസ്ട്രക്ചർ",
          featured: true,
          description:
            "നെടുമ്പുറത്ത് ടവേഴ്സിൽ IonGrid എനർജി സൊല്യൂഷൻസുമായി സഹകരിച്ച് OCPP 1.6J/2.0.1 മാനദണ്ഡങ്ങളിൽ പ്രവർത്തിക്കുന്ന 90 kW ഡ്യുവൽ-ഗൺ CCS2 DC ഫാസ്റ്റ് ചാർജിംഗ് സ്റ്റേഷനും 3.3 kW 16A AC ചാർജിംഗ് പോയിന്റും.",
          specs: ["90 kW DC ഫാസ്റ്റ്", "ഡ്യുവൽ-ഗൺ CCS2", "3.3 kW AC", "IonGrid നെറ്റ്‌വർക്ക്"],
          details: {
            overview:
              "തൊടുപുഴ നഗരമധ്യത്തിൽ വിശ്വസനീയമായ പൊതു ഇലക്ട്രിക് വാഹന ഫാസ്റ്റ് ചാർജിംഗ് കേന്ദ്രം.",
            location: "നെടുമ്പുറത്ത് ടവേഴ്സ്, തൊടുപുഴ സിറ്റി സെന്റർ (ജോസ്കോ ജ്വല്ലറിക്ക് എതിർവശം)",
            highlights: [
              "90 kW ഡ്യുവൽ-ഗൺ CCS2 DC ഫാസ്റ്റ് ചാർജർ + 3.3 kW AC പോയിന്റ്",
              "IonGrid എനർജി സൊല്യൂഷൻസുമായി പങ്കാളിത്തത്തിൽ പ്രവർത്തിക്കുന്നു",
              "OCPP 1.6J / 2.0.1 ഓപ്പൺ ചാർജിംഗ് സ്റ്റാൻഡേർഡുകൾ",
            ],
          },
          actions: [
            { label: "ഗൂഗിൾ മാപ്സ്", href: SITE_LINKS.chargeHub.googleMaps },
            { label: "PlugShare ലിസ്റ്റിംഗ്", href: SITE_LINKS.chargeHub.plugShare },
            { label: "charge.nktgroup.in", href: SITE_LINKS.chargeHub.website },
          ],
        },
        {
          id: "nedumpurath-towers",
          name: "നെടുമ്പുറത്ത് ടവേഴ്സ്",
          badge: "വാണിജ്യ കെട്ടിടം",
          description:
            "തൊടുപുഴ സിറ്റി സെന്ററിൽ ഇടുക്കി റോഡിൽ ജോസ്കോ ജ്വല്ലറിക്ക് എതിർവശത്തുള്ള വാണിജ്യ സമുച്ചയം — ഓഫീസുകളുടെയും NKT ചാർജ് ഹബ്ബിന്റെയും കേന്ദ്രം.",
          details: {
            overview:
              "തൊടുപുഴ ഇടുക്കി റോഡിലുള്ള പ്രധാന വാണിജ്യ സമുച്ചയം.",
            location: "ഇടുക്കി റോഡ്, തൊടുപുഴ സിറ്റി സെന്റർ, ജോസ്കോ ജ്വല്ലറിക്ക് എതിർവശം",
            highlights: [
              "ഇടുക്കി റോഡിലെ എളുപ്പത്തിലുള്ള എത്തിച്ചേരൽ",
              "വാണിജ്യ ഓഫീസുകളും NKT ചാർജ് ഹബ്ബും",
              "ദീർഘകാല ഇൻഫ്രാസ്ട്രക്ചർ പരിപാലനം",
            ],
          },
          actions: [
            { label: "nktgroup.in", href: SITE_LINKS.nktGroup.website },
            { label: "ഗൂഗിൾ മാപ്സ്", href: SITE_LINKS.nktGroup.googleMaps },
          ],
        },
        {
          id: "nkt-vessels-house",
          name: "NKT വെസ്സൽസ് ഹൗസ്",
          badge: "പാരമ്പര്യ റീട്ടെയിൽ",
          description:
            "തൊടുപുഴ മാർക്കറ്റ് റോഡിൽ പതിറ്റാണ്ടുകളുടെ വിശ്വാസ്യതയോടെ പ്രവർത്തിക്കുന്ന പാത്രങ്ങളും ഗൃഹോപകരണങ്ങളും വിൽക്കുന്ന പ്രമുഖ റീട്ടെയിൽ സ്ഥാപനം.",
          details: {
            overview:
              "തൊടുപുഴ മാർക്കറ്റ് റോഡിലെ നെടുമ്പുറത്ത് ഗ്രൂപ്പിന്റെ അടിസ്ഥാന റീട്ടെയിൽ ബിസിനസ്സ് സംരംഭം.",
            location: "മാർക്കറ്റ് റോഡ്, തൊടുപുഴ, കേരളം",
            highlights: [
              "പതിറ്റാണ്ടുകളുടെ ഉപഭോക്തൃ വിശ്വാസം",
              "പരമ്പരാഗതവും ആധുനികവുമായ പാത്രങ്ങൾ, പിച്ചള ഉൽപ്പന്നങ്ങൾ, ഗൃഹോപകരണങ്ങൾ",
              "നെടുമ്പുറത്ത് ഗ്രൂപ്പിന്റെ അടിത്തറ",
            ],
          },
          actions: [{ label: "nktgroup.in", href: SITE_LINKS.nktGroup.website }],
        },
        {
          id: "thomonson-warehouse",
          name: "തോമൺസൺ വെയർഹൗസ്",
          badge: "ലോജിസ്റ്റിക്സ് & സ്റ്റോറേജ്",
          description:
            "പ്രാദേശിക ബിസിനസ്സ് ആവശ്യങ്ങൾക്കായുള്ള വാണിജ്യ വെയർഹൗസിംഗും സ്റ്റോറേജ് സൗകര്യവും.",
          details: {
            overview:
              "പ്രാദേശിക വ്യാപാര ആവശ്യങ്ങൾക്കായുള്ള സംഭരണ-ലോജിസ്റ്റിക്സ് കേന്ദ്രം.",
            location: "തൊടുപുഴ മേഖല, കേരളം",
            highlights: [
              "വ്യവസ്ഥാപിതമായ വാണിജ്യ സംഭരണം",
              "പ്രാദേശിക വിതരണ പിന്തുണ",
              "വിപുലീകരിക്കാവുന്ന സൗകര്യങ്ങൾ",
            ],
          },
          actions: [{ label: "ബന്ധപ്പെടുക", href: "#contact" }],
        },
      ],
    },
    systems: {
      chapter: "02 / സിസ്റ്റംസ് & എഞ്ചിനീയറിംഗ്",
      title: "സ്വകാര്യ ഇൻഫ്രാസ്ട്രക്ചറും സോഫ്റ്റ്‌വെയറും",
      intro:
        "ലോക്കൽ-ഫസ്റ്റ് ഓപ്പറേറ്റിംഗ് സിസ്റ്റങ്ങൾ, സീറോ-ട്രസ്റ്റ് എൻക്രിപ്റ്റഡ് സെൽഫ്-ഹോസ്റ്റിംഗ്, ഹ്യൂമൻ-ഇൻ-ദ-ലൂപ്പ് എ.ഐ വർക്ക്ഫ്ലോകൾ.",
      allProjectsCta: "എല്ലാ പ്രോജക്ടുകളും",
      aiCoreCta: "എ.ഐ കോർ",
      items: [
        {
          id: "thomu-os",
          name: "THOMU OS & nkt-fin-os",
          status: "BUILDING",
          description:
            "സെക്കൻഡ് ബ്രെയിനും സ്വകാര്യ-ബിസിനസ്സ് ഫിനാൻഷ്യൽ ഒ.എസും സംയോജിപ്പിക്കുന്ന സെൽഫ്-ഹോസ്റ്റഡ് സിസ്റ്റം (ഡബിൾ-എൻട്രി ലെഡ്ജറുകൾ, ഫൈവ് പോക്കറ്റ്സ് ക്യാഷ്-ഫ്ലോ, മനുഷ്യ അനുമതിയോടെയുള്ള എ.ഐ സി.എഫ്.ഒ അനലിറ്റിക്സ്).",
          tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Obsidian"],
        },
        {
          id: "homelab",
          name: "24/7 സെൽഫ്-ഹോസ്റ്റഡ് ഹോംലാബ്",
          status: "ACTIVE",
          description:
            "Lenovo ThinkCentre M920q-ൽ Ubuntu Server 24.04 LTS ഉപയോഗിച്ച് Docker, Ollama, Open WebUI, n8n, Tailscale, Cloudflare Tunnels എന്നിവ പബ്ലിക് പോർട്ട് ഫോർവേഡിംഗ് ഇല്ലാതെ പ്രവർത്തിക്കുന്നു.",
          tags: ["Ubuntu Server", "Docker", "Tailscale", "Ollama", "n8n"],
        },
        {
          id: "ev-telemetry",
          name: "ബിസിനസ്സ് ഓട്ടോമേഷനും ഇ.വി ടെലിമെട്രിയും",
          status: "IN PROGRESS",
          description:
            "NKT ചാർജ് ഹബ്ബിനും NKT ഗ്രൂപ്പിനുമായി WhatsApp Business എ.ഐ റൂട്ടിംഗ്, OCPI ഇന്റഗ്രേഷൻ, ഓപ്പറേഷണൽ ഡാഷ്ബോർഡുകൾ.",
          tags: ["OCPP / OCPI", "n8n", "MCP", "Supabase"],
        },
        {
          id: "silent-nas",
          name: "പ്രൈവറ്റ് ക്ലൗഡ് & സൈലന്റ് NAS",
          status: "PLANNED",
          description:
            "24/7 NVMe ഹോട്ട് ടയറും MergerFS, SnapRAID, WireGuard എന്നിവ വഴിയുള്ള Wake-on-Demand കോൾഡ് സ്റ്റോറേജും.",
          tags: ["Linux", "MergerFS", "SnapRAID", "WireGuard"],
        },
      ],
    },
    lab: {
      chapter: "03 / ക്രിയേറ്റീവ് ലാബ് & സ്റ്റാക്ക്",
      title: "വിഷ്വൽസ്, ഹാർഡ്‌വെയർ & സജീവ നിർമ്മിതികൾ",
      intro:
        "വിഷ്വൽ സ്റ്റോറിടെല്ലിംഗ്, 3D പ്രിന്റിംഗ്, ഇലക്ട്രിക് മൊബിലിറ്റി സാങ്കേതികവിദ്യ എന്നിവ സംഗമിക്കുന്ന ഇടം.",
      cards: [
        {
          title: "വി.എഫ്.എക്സ് & സിനിമാറ്റോഗ്രഫി",
          description:
            "After Effects, Blender, DaVinci Resolve എന്നിവ ഉപയോഗിച്ച് മോഷൻ ട്രാക്കിംഗ്, കമ്പോസിറ്റിംഗ്, 3D ഇന്റഗ്രേഷൻ.",
          tools: ["After Effects", "Blender", "DaVinci Resolve"],
        },
        {
          title: "3D പ്രിന്റിംഗ് & പ്രോട്ടോടൈപ്പിംഗ്",
          description:
            "ഹോംലാബ് മൗണ്ടുകൾ, എൻക്ലോഷറുകൾ, ക്രിയേറ്റർ ഹാർഡ്‌വെയർ ആക്സസറികൾ എന്നിവയുടെ രൂപകൽപ്പനയും നിർമ്മാണവും.",
          tools: ["CAD", "Additive Fabrication", "Enclosures"],
        },
        {
          title: "ഇ.വി & മൊബിലിറ്റി ഇക്കോസിസ്റ്റം",
          description:
            "പുതുതലമുറ ഇലക്ട്രിക് വാഹനങ്ങൾ, DC ഫാസ്റ്റ് ചാർജിംഗ് ആർക്കിടെക്ചർ, കേരളത്തിലെ ഇ.വി ശൃംഖല.",
          tools: ["CCS2 DC", "OCPP 2.0.1", "Grid Telemetry"],
        },
      ],
      tabNow: "ഇപ്പോൾ & മാറ്റങ്ങൾ",
      tabSetup: "സെറ്റപ്പ് ഷെൽഫ്",
      changelog: [
        {
          date: "ഡിസംബർ 2026",
          title: "georgesthomas.in ഫ്ലാഗ്ഷിപ്പ് സൈറ്റ് ലോഞ്ച്",
          detail: "Three.js-ഉം ഇംഗ്ലീഷ്/മലയാളം പിന്തുണയുമുള്ള ഏകീകൃത ഡിജിറ്റൽ ആസ്ഥാനം.",
        },
        {
          date: "നവംബർ 2026",
          title: "Ubuntu 24.04 Docker & ലോക്കൽ എ.ഐ ഹോംലാബ്",
          detail: "Lenovo ThinkCentre M920q-ൽ Ollama, Open WebUI, n8n, Tailscale എന്നിവ സജീവമായി.",
        },
        {
          date: "മാർച്ച് 2026",
          title: "തൊടുപുഴയിൽ NKT ചാർജ് ഹബ്ബ് 90 kW DC സ്റ്റേഷൻ",
          detail: "നെടുമ്പുറത്ത് ടവേഴ്സിൽ IonGrid ശൃംഖലയിൽ ഡ്യുവൽ-ഗൺ CCS2 ഫാസ്റ്റ് ചാർജിംഗ് ആരംഭിച്ചു.",
        },
      ],
      setupShelf: [
        {
          category: "വർക്ക്സ്റ്റേഷൻ",
          items: ["പ്രൈമറി ഡെസ്ക്ടോപ്പ് & ഡിസ്പ്ലേ", "കളർ-കാലിബ്രേറ്റഡ് എഡിറ്റിംഗ് മോണിറ്റർ", "3D-പ്രിന്റഡ് ഡെസ്ക് മൗണ്ടുകൾ"],
        },
        {
          category: "ഹോംലാബ് സെർവർ",
          items: ["Lenovo ThinkCentre M920q", "Ubuntu Server 24.04 LTS", "Docker + Tailscale + Cloudflare Tunnels"],
        },
        {
          category: "ഡെവ് സ്റ്റാക്ക്",
          items: ["Next.js 16 + TypeScript", "FastAPI + PostgreSQL", "Ollama + Open WebUI + n8n"],
        },
        {
          category: "ക്രിയേറ്റീവ് / VFX ടൂളുകൾ",
          items: ["Adobe After Effects", "Blender 3D", "DaVinci Resolve"],
        },
      ],
    },
    timeline: {
      chapter: "04 / യാത്രയും തത്വങ്ങളും",
      title: "വഴിയും പ്രവർത്തന തത്വങ്ങളും",
      milestones: [
        {
          year: "പൈതൃകം",
          title: "എൻ.കെ. തോമസ് സ്ഥാപിച്ച അടിത്തറ",
          detail: "തൊടുപുഴയിൽ റീട്ടെയിൽ വിശ്വാസ്യതയിലും വാണിജ്യ റിയൽ എസ്റ്റേറ്റിലും അധിഷ്ഠിതമായ സംരംഭത്തിന്റെ തുടക്കം.",
        },
        {
          year: "2026",
          title: "NKT ചാർജ് ഹബ്ബും സ്വകാര്യ സിസ്റ്റങ്ങളും",
          detail: "90 kW CCS2 DC ഫാസ്റ്റ് ചാർജർ ലോഞ്ച് ചെയ്യുകയും Ubuntu/Docker ഹോംലാബും nkt-fin-os ആർക്കിടെക്ചറും നിർമ്മിക്കുകയും ചെയ്തു.",
        },
        {
          year: "2027–2029",
          title: "വിപുലീകരിക്കുന്ന ഇക്കോസിസ്റ്റം",
          detail: "നെടുമ്പുറത്ത് ഗ്രൂപ്പ് ഡിജിറ്റൽ പ്രവർത്തനങ്ങൾ, OCPI/EV ടെലിമെട്രി, ഏകീകൃത THOMU ഡിജിറ്റൽ ഇക്കോസിസ്റ്റം എന്നിവയുടെ വളർച്ച.",
        },
      ],
      principlesTitle: "പ്രവർത്തന തത്വങ്ങൾ",
      principles: [
        {
          index: "01",
          title: "വളരുന്ന സംവിധാനങ്ങൾ നിർമ്മിക്കുക",
          description:
            "ബിസിനസ്സ്, ധനകാര്യം, വിജ്ഞാനം, സോഫ്റ്റ്‌വെയർ എന്നിവയിൽ ഒരേസമയം ഒരു പ്രധാന സിസ്റ്റം പൂർത്തിയാക്കുക.",
        },
        {
          index: "02",
          title: "സ്വകാര്യതയും ലോക്കൽ-ഫസ്റ്റ് സമീപനവും",
          description:
            "സ്വന്തം ഡാറ്റ പൂർണ്ണമായും സ്വന്തമാക്കുക; എൻക്രിപ്റ്റഡ് മെഷ് നെറ്റ്‌വർക്കുകളിൽ പ്രവർത്തിക്കുക.",
        },
        {
          index: "03",
          title: "കൃത്യത ആദ്യം, ആവശ്യമുള്ളിടത്ത് എ.ഐ",
          description:
            "കൃത്യമായ സോഫ്റ്റ്‌വെയർ മതിയായ ഇടങ്ങളിൽ എ.ഐ ഉപയോഗിക്കരുത്; എ.ഐ നിർദ്ദേശിക്കുന്നു, മനുഷ്യർ തീരുമാനമെടുക്കുന്നു.",
        },
      ],
    },
    contact: {
      chapter: "05 / ബന്ധപ്പെടുക",
      headline:
        "ഇ.വി ഇൻഫ്രാസ്ട്രക്ചർ പങ്കാളിത്തങ്ങൾ, വാണിജ്യ അന്വേഷണങ്ങൾ, സിസ്റ്റംസ് എഞ്ചിനീയറിംഗ് ചർച്ചകൾ എന്നിവയ്ക്കായി ബന്ധപ്പെടാം.",
      emailLabel: "നേരിട്ടുള്ള ഇമെയിൽ",
      copyButton: "കോപ്പി",
      copiedToast: "ഇമെയിൽ ക്ലിപ്പ്ബോർഡിലേക്ക് പകർത്തി",
      locationLabel: "സ്ഥലം",
      socialsLabel: "ഔദ്യോഗിക പ്രൊഫൈലുകൾ",
      form: {
        nameLabel: "പേര്",
        namePlaceholder: "നിങ്ങളുടെ മുഴുവൻ പേര്",
        emailLabel: "ഇമെയിൽ",
        emailPlaceholder: "you@domain.com",
        phoneLabel: "ഫോൺ (നിർബന്ധമില്ല)",
        phonePlaceholder: "+91 ...",
        categoryLabel: "വിഭാഗം",
        categories: [
          "പൊതുവായ അന്വേഷണം",
          "NKT ചാർജ് ഹബ്ബ്",
          "നെടുമ്പുറത്ത് ടവേഴ്സ്",
          "NKT വെസ്സൽസ് ഹൗസ്",
          "ടെക് & സഹകരണം",
        ],
        messageLabel: "സന്ദേശം",
        messagePlaceholder: "നിങ്ങളുടെ അന്വേഷണത്തെക്കുറിച്ച് ചുരുക്കി എഴുതുക...",
        consentText:
          "ഈ അന്വേഷണത്തിന് മറുപടി നൽകുന്നതിനായി മാത്രം എന്റെ വിവരങ്ങൾ ഉപയോഗിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു —",
        privacyLinkText: "സ്വകാര്യതാ നയം",
        submit: "സന്ദേശം അയക്കുക",
        submitting: "അയക്കുന്നു...",
        successMessage: "സന്ദേശം ലഭിച്ചു. ബന്ധപ്പെട്ടതിന് നന്ദി.",
        consentError: "സന്ദേശം അയക്കുന്നതിന് ദയവായി സമ്മത ബോക്സ് ടിക്ക് ചെയ്യുക.",
      },
    },
    footer: {
      privacy: "സ്വകാര്യതാ നയം",
      llms: "llms.txt",
      copyright: "© 2026 ജോർജ് എസ്. തോമസ് · തൊടുപുഴ, കേരളം, ഇന്ത്യ",
    },
    privacyPage: {
      eyebrow: "ഇന്ത്യ DPDPA സ്വകാര്യതാ നയം",
      title: "സ്വകാര്യതാ നയവും ഡാറ്റാ സംരക്ഷണവും",
      lastUpdated: "അവസാനം പുതുക്കിയത്: ഡിസംബർ 25, 2026",
      backHome: "ഹോമിലേക്ക് മടങ്ങുക",
      sections: [
        {
          heading: "1. ഡാറ്റാ ഫിഡ്യൂഷ്യറി",
          body: "ഈ വെബ്സൈറ്റ് (georgesthomas.in) നടത്തുന്നത് തൊടുപുഴ നെടുമ്പുറത്ത് ഗ്രൂപ്പ് (NKT Group) മാനേജിംഗ് ഡയറക്ടർ ജോർജ് എസ്. തോമസ് ആണ്. ബന്ധപ്പെടാനുള്ള ഇമെയിൽ: georgesthomasnedumpurath@gmail.com.",
        },
        {
          heading: "2. ശേഖരിക്കുന്ന വിവരങ്ങളും കുക്കീ-രഹിത അനലിറ്റിക്സും",
          body: "ഞങ്ങൾ ട്രാക്കിംഗ് കുക്കികളോ പരസ്യ പിക്സലുകളോ ഉപയോഗിക്കുന്നില്ല. കുക്കീ-രഹിത അനലിറ്റിക്സ് മാത്രമാണ് ഉപയോഗിക്കുന്നത്. കോൺടാക്റ്റ് ഫോം വഴി നിങ്ങൾ സ്വമേധയാ നൽകുന്ന വിവരങ്ങൾ (പേര്, ഇമെയിൽ, വിഭാഗം, സന്ദേശം) മാത്രമേ ശേഖരിക്കുന്നുള്ളൂ.",
        },
        {
          heading: "3. ഉപയോഗ പരിധിയും സംരക്ഷണ കാലാവധിയും",
          body: "ഫോമിലൂടെ ലഭിക്കുന്ന വിവരങ്ങൾ നിങ്ങളുടെ സന്ദേശത്തിന് മറുപടി നൽകുന്നതിന് മാത്രമേ ഉപയോഗിക്കൂ. ആവശ്യമായ കാലയളവിലേക്ക് മാത്രമേ ഇവ സൂക്ഷിക്കുകയുള്ളൂ.",
        },
        {
          heading: "4. തേർഡ്-പാർട്ടി പ്രോസസ്സറുകൾ",
          body: "ഹോസ്റ്റിംഗ്, സ്പാം പ്രതിരോധം, ഇമെയിൽ വിതരണം എന്നിവയ്ക്കായി വിശ്വസനീയ സേവനങ്ങൾ (Vercel, Cloudflare Turnstile, Resend) മാത്രമാണ് ഉപയോഗിക്കുന്നത്. വ്യക്തിഗത വിവരങ്ങൾ ഒരിക്കലും വിൽക്കില്ല.",
        },
        {
          heading: "5. ഇന്ത്യൻ DPDPA നിയമപ്രകാരമുള്ള അവകാശങ്ങൾ",
          body: "ഡാറ്റാ പ്രിൻസിപ്പൽ എന്ന നിലയിൽ നിങ്ങൾക്ക് അഞ്ച് അവകാശങ്ങളുണ്ട്: (1) വിവരങ്ങൾ കാണാനുള്ള അവകാശം, (2) തിരുത്താനുള്ള അവകാശം, (3) ഡാറ്റ നീക്കം ചെയ്യാനുള്ള അവകാശം, (4) പരാതി പരിഹാര അവകാശം, (5) അസാന്നിധ്യത്തിൽ മറ്റൊരാളെ നോമിനേറ്റ് ചെയ്യാനുള്ള അവകാശം.",
        },
        {
          heading: "6. സമ്മതം പിൻവലിക്കലും പരാതി പരിഹാരവും",
          body: "ഏത് സമയത്തും 'DPDP Data Request' എന്ന വിഷയത്തോടെ georgesthomasnedumpurath@gmail.com എന്ന വിലാസത്തിൽ ഇമെയിൽ അയച്ച് നിങ്ങളുടെ അവകാശങ്ങൾ വിനിയോഗിക്കാം.",
        },
      ],
    },
    notFound: {
      eyebrow: "404 • പേജ് ലഭ്യമല്ല",
      title: "ഈ പാത കണ്ടെത്താനായില്ല.",
      description: "നിങ്ങൾ തിരഞ്ഞ പേജ് georgesthomas.in-ൽ ലഭ്യമല്ല.",
      cta: "ഹോമിലേക്ക് മടങ്ങുക",
    },
  },
};
