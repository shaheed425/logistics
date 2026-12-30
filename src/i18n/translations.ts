export type Language = "en" | "ar";

export const clientsList = [
  "STARLINKS Logistics",
  "NASHAR Trading Company",
  "MOSANADA Logistics",
  "HungerStation",
  "Amazon",
  "ABER Transportation Company",
  "BINZAGAR Co. Ltd.",
  "KERRY Logistics",
  "AGILITY Logistics",
  "GULF Medical",
  "UNIMED Medical",
  "BASEM Trading Company",
  "ERZAM Chocolates",
] as const;

export const translations = {
  en: {
    dir: "ltr" as const,
    nav: {
      home: "Home",
      services: "Services",
      about: "About Us",
      getQuote: "Get a Quote",
      brandTitle: "Maealim Al-Mudun",
      brandSub: "Logistics & Transportation",
      switchLang: "العربية",
    },
    hero: {
      badge: "Riyadh • Kingdom of Saudi Arabia",
      headline: "Moving Your Business Forward.",
      subheadline: "Reliable Transportation. Smarter Logistics.",
      description:
        "Delivering dependable transportation, dedicated fleet solutions, and efficient warehousing services across the Kingdom of Saudi Arabia.",
      primaryCta: "Explore Our Services",
      secondaryCta: "Get a Quote",
      slides: [
        {
          id: "domestic",
          label: "Domestic Transportation",
          caption: "Kingdom-Wide Commercial Freight & Express Distribution",
          image: "/images/hero-domestic.webp",
          alt: "Heavy-duty white semi-truck transporting commercial freight on a Saudi Arabian highway",
        },
        {
          id: "fleet",
          label: "Dedicated Vehicles & Fleet",
          caption: "Company-Owned Trucks, Trailers & Outsourced Carriers",
          image: "/images/hero-fleet.webp",
          alt: "Maealim Al-Mudun commercial logistics fleet lined up at Riyadh depot",
        },
        {
          id: "warehousing",
          label: "Warehousing & Distribution",
          caption: "Secure Storage, Inventory Handling & Timely Dispatch",
          image: "/images/hero-warehouse.webp",
          alt: "Modern high-bay logistics and distribution warehouse in Saudi Arabia",
        },
        {
          id: "vision2030",
          label: "Saudi Vision 2030",
          caption: "Supporting Saudi Arabia’s Growing Supply Chain & Logistics Hub",
          image: "/images/hero-vision2030.webp",
          alt: "Riyadh skyline and Saudi Vision 2030",
        },
      ],
    },
    overview: {
      eyebrow: "Who We Are",
      title: "Built for Saudi Arabia’s Supply Chain Momentum",
      description:
        "Maealim Al-Mudun Logistics & Transportation is an innovative transportation, logistics, and warehousing company committed to delivering reliable, affordable, and customer-focused supply chain solutions across the Kingdom of Saudi Arabia.",
      highlights: [
        "Customer-focused logistics solutions",
        "Experienced workforce across all levels",
        "Reliable and punctual deliveries",
        "Long-term business relationships",
        "Continuous technological improvements",
      ],
      cta: "Learn About Our Company",
      statNumber: "KSA",
      statLabel: "Owned Trucks & Trailers",
      statSub: "Supported by flexible rental & outsourced carriers",
    },
    servicesShowcase: {
      eyebrow: "Core Capabilities",
      title: "Integrated Transportation & Logistics Services",
      subtitle:
        "Tailored cargo movement, dedicated vehicle contracts, and warehousing solutions engineered for businesses of every scale.",
      viewAll: "View All Services",
      explore: "Explore Service",
      items: [
        {
          id: "domestic",
          title: "Domestic Transportation",
          description:
            "Dependable point-to-point cargo transport across Saudi Arabia with fast turnaround and punctual delivery.",
          image: "/images/hero-domestic.webp",
          href: "/services#domestic",
        },
        {
          id: "dedicated",
          title: "Dedicated Vehicle Services",
          description:
            "Contract-based dedicated vehicles selected to match your exact cargo specs, schedule, and route requirements.",
          image: "/images/hero-fleet.webp",
          href: "/services#dedicated",
        },
        {
          id: "warehousing",
          title: "Warehousing & Distribution",
          description:
            "Cost-effective storage, inventory handling, and organized distribution support for businesses and individuals.",
          image: "/images/hero-warehouse.webp",
          href: "/services#warehousing",
        },
        {
          id: "refrigerated",
          title: "Refrigerated & Frozen Transportation",
          description:
            "Temperature-controlled cold-chain fleet engineered for perishable food, medical supplies, and sensitive goods.",
          image: "/images/service-refrigerated.webp",
          href: "/services#refrigerated",
        },
        {
          id: "dry-cargo",
          title: "Dry Cargo Transportation",
          description:
            "Versatile dry-box and open-type carriers for commercial merchandise, retail distribution, and general freight.",
          image: "/images/service-drycargo.webp",
          href: "/services#dry-cargo",
        },
        {
          id: "heavy-fleet",
          title: "Heavy-Duty Fleet Solutions",
          description:
            "Heavy trailers, lorries, flatbeds, lowbeds, and boom trucks built for industrial machinery and oversized loads.",
          image: "/images/service-heavy.webp",
          href: "/services#heavy-fleet",
        },
      ],
    },
    fleetHighlights: {
      eyebrow: "Operational Strength",
      title: "A Versatile Fleet Ready for Every Route",
      description:
        "From agile city delivery units to heavy-duty intercity trailers, our fleet combines company-owned reliability with scalable outsourced capacity.",
      points: [
        "Company-owned trucks and trailers",
        "Multiple vehicle categories and sizes (Dyna, FSR, FTR, Trailers, Boom Trucks)",
        "Flexible rental and outsourced fleet options",
        "Customized transportation solutions for specialized cargo",
        "Temperature-controlled refrigerated and frozen units",
      ],
      cta: "Inspect Fleet Specifications",
      whatsappText:
        "Hello Maealim Al-Mudun, I would like to inquire about your fleet availability and transportation rates.",
    },
    whyChooseUs: {
      eyebrow: "The MAM Advantage",
      title: "Why Businesses Trust Maealim Al-Mudun",
      subtitle:
        "Every shipment is backed by disciplined risk management, trained professionals, and a relentless focus on punctual delivery.",
      items: [
        {
          title: "Quality & Reliability",
          description: "Consistent operational standards ensuring your cargo arrives intact and on schedule.",
        },
        {
          title: "Safe Transportation",
          description: "Comprehensive cargo care, strict safety protocols, and well-maintained vehicles.",
        },
        {
          title: "Competitive Pricing",
          description: "Transparent, cost-effective rates tailored to standard and custom logistics contracts.",
        },
        {
          title: "Experienced Professionals",
          description: "Skilled coordinators and trained drivers dedicated to responsive service.",
        },
        {
          title: "Customer-Focused Solutions",
          description: "Logistics plans structured around your specific supply chain timelines and goals.",
        },
        {
          title: "Timely Deliveries",
          description: "Prioritized dispatch and route planning to cut response times across the Kingdom.",
        },
        {
          title: "Flexible Fleet Availability",
          description: "Company-owned vehicles reinforced by reliable rental and outsourced carrier networks.",
        },
        {
          title: "Continuous Improvement",
          description: "Ongoing upgrades to our logistics processes, equipment, and team capabilities.",
        },
      ],
    },
    clients: {
      eyebrow: "Trusted Partnerships",
      title: "Our Valued Clients",
      subtitle:
        "Proudly supporting leading logistics providers, retail leaders, medical suppliers, and commercial enterprises across Saudi Arabia.",
    },
    ctaBanner: {
      eyebrow: "Start a Conversation",
      title: "Let’s Keep Your Business Moving.",
      description:
        "Discuss your domestic transportation, dedicated fleet, or warehousing requirements with our Riyadh operations team.",
      quoteBtn: "Request a Quotation",
      whatsappBtn: "Chat on WhatsApp",
      whatsappMsg:
        "Hello Maealim Al-Mudun, I would like to request a quotation for transportation / logistics services.",
    },
    servicesPage: {
      eyebrow: "Our Services",
      title: "End-to-End Logistics & Fleet Solutions",
      subtitle:
        "Comprehensive domestic transportation, dedicated contract vehicles, temperature-controlled freight, and warehousing across Saudi Arabia.",
      enquireBtn: "Enquire About This Service",
      sections: [
        {
          id: "domestic",
          tag: "01 / Kingdom-Wide Freight",
          title: "Domestic Transportation",
          description:
            "Maealim Al-Mudun provides dependable domestic transportation solutions for businesses of all sizes across the Kingdom of Saudi Arabia. We prioritize fast collection, disciplined scheduling, and punctual delivery to keep your supply chain moving smoothly.",
          bullets: [
            "Fast response times and prioritized dispatch upon collection",
            "Coverage across major Saudi cities and industrial hubs",
            "Reliable retail and commercial distribution packages",
          ],
          image: "/images/hero-domestic.webp",
          whatsappMsg:
            "Hello Maealim Al-Mudun, I would like to enquire about Domestic Transportation services.",
        },
        {
          id: "dedicated",
          tag: "02 / Contract Logistics",
          title: "Dedicated Vehicle Services",
          description:
            "Our dedicated vehicle service offers exclusive fleet allocation tailored to your operational volume and delivery schedule. Each vehicle is selected to high specifications and fully equipped for safe, secure point-of-use delivery.",
          bullets: [
            "Contract transportation for businesses of all sizes",
            "Dedicated fleet arrangements and customized vehicle allocation",
            "Safe, secure, and fully equipped transport units",
            "Flexible delivery requirements adapted to client schedules",
          ],
          image: "/images/hero-fleet.webp",
          whatsappMsg:
            "Hello Maealim Al-Mudun, I would like to enquire about Dedicated Vehicle Services.",
        },
        {
          id: "warehousing",
          tag: "03 / Storage & Fulfillment",
          title: "Warehousing & Distribution",
          description:
            "Whether you require short-term storage or an integrated distribution hub, Maealim Al-Mudun offers cost-effective warehouse and storage services for companies and individuals, managed by an efficient logistics workforce.",
          bullets: [
            "Customized warehousing arrangements tailored to your inventory",
            "Flexible storage solutions for commercial and individual needs",
            "Seamless dispatch and distribution support across the Kingdom",
          ],
          image: "/images/hero-warehouse.webp",
          whatsappMsg:
            "Hello Maealim Al-Mudun, I would like to enquire about Warehousing & Distribution services.",
        },
        {
          id: "refrigerated",
          tag: "04 / Cold Chain",
          title: "Refrigerated & Frozen Transportation",
          description:
            "Protect temperature-sensitive cargo across Saudi Arabia’s climate with our refrigerated and frozen transport fleet. Ideal for food distribution, chocolates, pharmaceuticals, and medical supplies.",
          bullets: [
            "Frozen and chilled temperature-controlled box trucks & trailers",
            "Available across Dyna, FSR, Lorry/FTR, and Heavy Trailers",
            "Strict thermal integrity from loading bay to final destination",
          ],
          image: "/images/service-refrigerated.webp",
          whatsappMsg:
            "Hello Maealim Al-Mudun, I would like to enquire about Refrigerated & Frozen Transportation.",
        },
        {
          id: "dry-cargo",
          tag: "05 / Commercial Freight",
          title: "Dry Cargo Transportation",
          description:
            "Versatile dry-box and open-type cargo transportation designed for packaged goods, FMCG, retail inventory, and general commercial freight requiring weather-protected or open-deck haulage.",
          bullets: [
            "Dry-box, curtain-side, and open-type configurations",
            "Scalable capacity from light city trucks to full-size trailers",
            "Safe loading, lashing, and timely intercity transit",
          ],
          image: "/images/service-drycargo.webp",
          whatsappMsg:
            "Hello Maealim Al-Mudun, I would like to enquire about Dry Cargo Transportation.",
        },
        {
          id: "heavy-fleet",
          tag: "06 / Specialized Haulage",
          title: "Heavy-Duty Fleet Solutions",
          description:
            "Engineered for construction, industrial equipment, and heavy commercial freight. Our heavy-duty fleet includes trailers, lorries, flatbed carriers, lowbed vehicles, and boom trucks.",
          bullets: [
            "Flatbed, lowbed, curtain, and open-type heavy trailers",
            "Boom trucks for heavy lifting and site-to-site transport",
            "Experienced heavy-vehicle operators and route coordination",
          ],
          image: "/images/service-heavy.webp",
          whatsappMsg:
            "Hello Maealim Al-Mudun, I would like to enquire about Heavy-Duty Fleet Solutions.",
        },
      ],
      fleetTable: {
        eyebrow: "Fleet Matrix",
        title: "Fleet Categories & Specifications",
        subtitle:
          "Choose from our company-owned fleet of trucks and trailers plus outsourced capacity across every major vehicle class.",
        colVehicle: "Vehicle Category",
        colTypes: "Available Configurations",
        colAction: "Enquiry",
        bookBtn: "Request Quote",
        rows: [
          {
            vehicle: "Dyna",
            types: ["Frozen", "Refrigerated", "Dry Box", "Open Type"],
          },
          {
            vehicle: "FSR",
            types: ["Frozen", "Refrigerated", "Dry Box", "Open Type"],
          },
          {
            vehicle: "Lorry / FTR",
            types: ["Frozen", "Refrigerated", "Dry Box", "Open Type"],
          },
          {
            vehicle: "Trailers",
            types: [
              "Frozen",
              "Refrigerated",
              "Dry Box",
              "Curtain",
              "Lowbed",
              "Flatbed",
              "Open Type",
            ],
          },
          {
            vehicle: "Boom Trucks",
            types: ["All Types"],
          },
        ],
      },
      quality: {
        eyebrow: "Operational Standards",
        title: "Quality Management",
        description:
          "Delivering quality, safety, and reliability on time to meet our clients’ needs. We assess each project’s value and optimize effective risk management to understand your specific business requirements and provide standard or customized logistics solutions with competitive rates.",
        pillars: [
          "Safety & Reliability First",
          "Effective Risk Management",
          "Competitive & Transparent Rates",
          "Customized Logistics Solutions",
          "Continuous Employee Development",
          "Expanding Kingdom-Wide Network",
        ],
      },
    },
    aboutPage: {
      eyebrow: "About Maealim Al-Mudun",
      title: "Driven by Reliability, Built on Trust",
      subtitle:
        "A Saudi Arabian transportation, logistics, and warehousing company dedicated to moving commerce forward with professionalism and precision.",
      intro: {
        eyebrow: "Company Profile",
        title: "Who We Are",
        paragraphs: [
          "Maealim Al-Mudun Logistics & Transportation is an innovative company specializing in domestic transportation, logistics, and warehousing services across the Kingdom of Saudi Arabia.",
          "Our goal is clear: to be one of the most reliable and affordable transportation service providers in Saudi Arabia—making a measurable, positive difference in our clients’ operations while building long-term partnerships with local market leaders and growing enterprises alike.",
          "Our experienced workforce brings credibility and responsiveness at every operational level, helping us reduce response times and deliver punctual service at all times. We focus on teamwork, responsive customer support, and continuous technical and equipment upgrades across our logistics processes.",
        ],
      },
      visionMission: {
        visionTitle: "Our Vision",
        visionText:
          "To become the preferred provider of integrated logistics and transportation solutions in Saudi Arabia, with a long-term ambition to expand our footprint across the Middle East.",
        missionTitle: "Our Mission",
        missionText:
          "To provide innovative, reliable, and value-added supply chain solutions in the Kingdom by understanding our customers’ needs and delivering effective logistics backed by the right mix of human and operational capital.",
      },
      values: {
        eyebrow: "What Guides Us",
        title: "Our Core Values",
        items: [
          {
            title: "Teamwork",
            description: "One unified team working seamlessly across dispatch, drivers, and client support.",
          },
          {
            title: "Empowerment",
            description: "Equipping our professionals with the tools and authority to solve challenges fast.",
          },
          {
            title: "Accountability",
            description: "Taking full ownership of every shipment, timeline, and client commitment.",
          },
          {
            title: "Responsible Care",
            description: "Protecting cargo integrity, road safety, and operational compliance at every mile.",
          },
          {
            title: "Customer Orientation",
            description: "Designing flexible, responsive solutions around each client’s exact requirements.",
          },
          {
            title: "Transparency",
            description: "Clear communication, honest pricing, and open reporting with clients and partners.",
          },
          {
            title: "Trustworthiness",
            description: "Building enduring relationships through integrity, dependability, and consistent follow-through.",
          },
          {
            title: "Professionalism",
            description: "Attracting, motivating, and developing dedicated specialists who take pride in excellence.",
          },
        ],
      },
      fleet: {
        eyebrow: "Fleet Capacity",
        title: "Company-Owned Trucks & Trailers",
        description:
          "We operate a diverse fleet of company-owned trucks and trailers—including Dyna, FSR, Lorry/FTR, heavy trailers, and boom trucks—supported by additional rental and outsourced carriers so we can scale rapidly to meet any client requirement.",
        highlights: [
          "Company-owned trucks & trailers",
          "Outsourced & rental carrier network",
          "Frozen, refrigerated, dry-box & open-type",
          "Flatbed, lowbed, curtain & boom trucks",
        ],
      },
      transportationSummary: {
        eyebrow: "Service Scope",
        title: "Our Transportation & Dedicated Vehicle Services",
        description:
          "Maealim Al-Mudun transportation services encompass contract solutions for customers of all sizes—tailored to your operational requirements with a strong focus on fast, punctual delivery across diverse vehicle types and sizes.",
        cta: "Explore All Services",
      },
      commitment: {
        eyebrow: "Quality & Customer Commitment",
        title: "Exceeding Expectations Across Every Mile",
        description:
          "We are committed to delivering quality, safety, and reliability on time. By assessing each project’s value and optimizing risk management, we provide both standard and customized logistics solutions at competitive rates—backed by continuous workforce development and network expansion across the Kingdom.",
      },
      future: {
        eyebrow: "Looking Ahead",
        title: "Our Future Focus",
        subtitle:
          "As we continue serving Saudi Arabia’s dynamic economy, our long-term strategic ambitions focus on sustainable growth and regional leadership:",
        items: [
          {
            title: "Expansion of Existing Operations",
            description:
              "Scaling our domestic fleet, warehousing footprint, and intercity coverage across the Kingdom.",
          },
          {
            title: "Strategic Joint Ventures",
            description:
              "Forming new joint ventures in our core transportation and logistics businesses.",
          },
          {
            title: "Diversification into Progressive Sectors",
            description:
              "Expanding our capabilities into emerging, high-growth supply chain and industrial sectors.",
          },
          {
            title: "Sustainable Business Growth",
            description:
              "Building long-term institutional strength and operational excellence for stakeholders.",
          },
        ],
      },
    },
    quoteModal: {
      title: "Request a Transportation Quote",
      subtitle:
        "Select your required service and vehicle type to send an instant enquiry via WhatsApp or Email.",
      nameLabel: "Company / Contact Name",
      namePlaceholder: "e.g. Abdullah Al-Rashid",
      serviceLabel: "Service Required",
      vehicleLabel: "Vehicle Category",
      routeLabel: "Route / Cargo Details",
      routePlaceholder: "e.g. Riyadh to Jeddah, chilled goods, 2 trips/week",
      sendWhatsApp: "Send via WhatsApp",
      sendEmail: "Send via Email",
      services: [
        "Domestic Transportation",
        "Dedicated Vehicle Services",
        "Warehousing & Distribution",
        "Refrigerated & Frozen Transportation",
        "Dry Cargo Transportation",
        "Heavy-Duty Fleet Solutions",
      ],
      vehicles: [
        "Dyna (Frozen / Refrigerated / Dry / Open)",
        "FSR (Frozen / Refrigerated / Dry / Open)",
        "Lorry / FTR (Frozen / Refrigerated / Dry / Open)",
        "Trailer (Frozen / Refrigerated / Dry / Curtain / Lowbed / Flatbed)",
        "Boom Truck",
        "Not Sure / Need Recommendation",
      ],
    },
    footer: {
      description:
        "Reliable domestic transportation, dedicated fleet solutions, and warehousing services across the Kingdom of Saudi Arabia.",
      quickLinks: "Quick Links",
      servicesTitle: "Core Services",
      contactTitle: "Contact Details",
      rights: "Maealim Al-Mudun Logistics & Transportation. All rights reserved.",
      locationLabel: "Location",
      phoneLabel: "Phone",
      emailLabel: "Email",
    },
    whatsappFloat: {
      tooltip: "Chat with us on WhatsApp",
      defaultMsg:
        "Hello Maealim Al-Mudun Logistics & Transportation, I would like to enquire about your services.",
    },
  },
  ar: {
    dir: "rtl" as const,
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      about: "من نحن",
      getQuote: "اطلب عرض سعر",
      brandTitle: "مؤسسة معالم المدن",
      brandSub: "للنقليات والخدمات اللوجستية",
      switchLang: "English",
    },
    hero: {
      badge: "الرياض • المملكة العربية السعودية",
      headline: "ننقل أعمالك نحو الأمام.",
      subheadline: "نقل موثوق. خدمات لوجستية أذكى.",
      description:
        "نقدم خدمات نقل بري موثوقة، وحلول أسطول مخصصة، وخدمات تخزين وتوزيع فعالة في جميع أنحاء المملكة العربية السعودية.",
      primaryCta: "استكشف خدماتنا",
      secondaryCta: "اطلب عرض سعر",
      slides: [
        {
          id: "domestic",
          label: "النقل الداخلي",
          caption: "شحن تجاري وتوزيع سريع عبر مدن المملكة",
          image: "/images/hero-domestic.webp",
          alt: "شاحنة نقل ثقيلة على طريق سريع في المملكة العربية السعودية",
        },
        {
          id: "fleet",
          label: "المركبات المخصصة والأسطول",
          caption: "شاحنات ومقطورات مملوكة بالإضافة إلى ناقلات متعاقدة",
          image: "/images/hero-fleet.webp",
          alt: "أسطول شاحنات مؤسسة معالم المدن في الرياض",
        },
        {
          id: "warehousing",
          label: "التخزين والتوزيع",
          caption: "حلول تخزين آمنة وإدارة مخزون وتوزيع منظم",
          image: "/images/hero-warehouse.webp",
          alt: "مستودع لوجستي حديث في المملكة العربية السعودية",
        },
        {
          id: "vision2030",
          label: "رؤية السعودية 2030",
          caption: "دعم قطاع النقل والخدمات اللوجستية في المملكة",
          image: "/images/hero-vision2030.webp",
          alt: "أفق الرياض ورؤية السعودية 2030",
        },
      ],
    },
    overview: {
      eyebrow: "من نحن",
      title: "شريكك الموثوق في سلاسل الإمداد بالمملكة",
      description:
        "مؤسسة معالم المدن للنقليات والخدمات اللوجستية هي كيان وطني مبتكر متخصص في النقل الداخلي، والخدمات اللوجستية، والتخزين، ملتزمة بتقديم حلول موثوقة وبأسعار تنافسية تركز على احتياجات العملاء في المملكة العربية السعودية.",
      highlights: [
        "حلول لوجستية مصممة لخدمة العملاء",
        "فريق عمل ذو خبرة عالية في جميع المستويات",
        "توصيل موثوق والتزام تام بالمواعيد",
        "علاقات عمل طويلة الأمد مع عملائنا",
        "تطوير تقني مستمر للعمليات والمعدات",
      ],
      cta: "تعرّف على مؤسستنا",
      statNumber: "المملكة",
      statLabel: "شاحنة ومقطورة مملوكة",
      statSub: "مدعومة بخيارات تأجير وأسطول مساند مرن",
    },
    servicesShowcase: {
      eyebrow: "القدرات الأساسية",
      title: "خدمات نقل ولوجستيات متكاملة",
      subtitle:
        "حلول شحن مخصصة، وعقود مركبات مخصصة، وخدمات تخزين مصممة لتلبية متطلبات الشركات بمختلف أحجامها.",
      viewAll: "عرض جميع الخدمات",
      explore: "تفاصيل الخدمة",
      items: [
        {
          id: "domestic",
          title: "النقل الداخلي",
          description:
            "نقل بضائع موثوق بين مدن المملكة العربية السعودية بسرعة استجابة عالية والتزام بالمواعيد.",
          image: "/images/hero-domestic.webp",
          href: "/services#domestic",
        },
        {
          id: "dedicated",
          title: "خدمات المركبات المخصصة",
          description:
            "تخصيص مركبات بعقود مرنة ومواصفات عالية تتناسب مع حجم بضائعك ومساراتك.",
          image: "/images/hero-fleet.webp",
          href: "/services#dedicated",
        },
        {
          id: "warehousing",
          title: "التخزين والتوزيع",
          description:
            "مستودعات عالية الجودة وحلول تخزين وتوزيع فعالة من حيث التكلفة للشركات والأفراد.",
          image: "/images/hero-warehouse.webp",
          href: "/services#warehousing",
        },
        {
          id: "refrigerated",
          title: "النقل المبرد والمجمد",
          description:
            "أسطول نقل مبرد ومجمد متحكم بدرجة حرارته للأغذية والمنتجات الطبية والبضائع الحساسة.",
          image: "/images/service-refrigerated.webp",
          href: "/services#refrigerated",
        },
        {
          id: "dry-cargo",
          title: "نقل البضائع الجافة",
          description:
            "شاحنات صندوقية مغلقة ومفتوحة لنقل البضائع التجارية ومنتجات التجزئة والشحن العام.",
          image: "/images/service-drycargo.webp",
          href: "/services#dry-cargo",
        },
        {
          id: "heavy-fleet",
          title: "حلول الأسطول الثقيل",
          description:
            "تريلات ولوريات وسطحات ولوبد وشاحنات بوم لنقل المعدات الصناعية والحمولات الثقيلة.",
          image: "/images/service-heavy.webp",
          href: "/services#heavy-fleet",
        },
      ],
    },
    fleetHighlights: {
      eyebrow: "القوة التشغيلية",
      title: "أسطول متنوع جاهز لكل مسار",
      description:
        "من شاحنات التوزيع داخل المدن إلى المقطورات الثقيلة بين المناطق، يجمع أسطولنا بين موثوقية المركبات المملوكة ومرونة الأسطول المساند.",
      points: [
        "شاحنات ومقطورات مملوكة للمؤسسة",
        "فئات وأحجام متعددة (دينا، FSR، FTR، تريلات، شاحنات بوم)",
        "خيارات مرنة للتأجير والناقلين المتعاقدين",
        "حلول نقل مخصصة للبضائع المتنوعة",
        "وحدات نقل مبردة ومجمدة متحكم بحرارتها",
      ],
      cta: "استعراض مواصفات الأسطول",
      whatsappText:
        "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن توفر الأسطول وأسعار النقل.",
    },
    whyChooseUs: {
      eyebrow: "مزايا معالم المدن",
      title: "لماذا يثق العملاء بمؤسسة معالم المدن",
      subtitle:
        "تستند كل رحلة نقل إلى إدارة مخاطر فعالة، وسائقين مدربين، والتزام راسخ بالتسليم في الوقت المحدد.",
      items: [
        {
          title: "الجودة والموثوقية",
          description: "معايير تشغيلية دقيقة تضمن وصول بضائعكم بأمان وفي الوقت المحدد.",
        },
        {
          title: "النقل الآمن",
          description: "عناية شاملة بالبضائع وبروتوكولات سلامة صارمة لأسطول مجهز بالكامل.",
        },
        {
          title: "أسعار تنافسية",
          description: "تسعير واضح ومناسب للعملاء في العقود القياسية والحلول المخصصة.",
        },
        {
          title: "كفاءات ذات خبرة",
          description: "منسقو عمليات وسائقون مدربون تدريبًا عاليًا على كفالة معالم المدن.",
        },
        {
          title: "حلول محورها العميل",
          description: "خطط لوجستية مصممة حول متطلبات سلسلة الإمداد الخاصة بكم.",
        },
        {
          title: "الالتزام بالمواعيد",
          description: "أولوية في التنفيذ وتقليص زمن الاستجابة في جميع مناطق المملكة.",
        },
        {
          title: "مرونة توفر الأسطول",
          description: "مركبات مملوكة مدعومة بشبكة تأجير وناقلين موثوقين.",
        },
        {
          title: "التطوير المستمر",
          description: "تحديثات متواصلة لأساليب العمل اللوجستية والمعدات وتأهيل المنسوبين.",
        },
      ],
    },
    clients: {
      eyebrow: "شراكات موثوقة",
      title: "عملاؤنا الكرام",
      subtitle:
        "نفخر بخدمة كبرى شركات الخدمات اللوجستية، والتجزئة، والقطاع الطبي، والشركات التجارية في المملكة.",
    },
    ctaBanner: {
      eyebrow: "تواصل معنا",
      title: "لنحافظ على استمرارية حركة أعمالك.",
      description:
        "ناقش متطلبات النقل الداخلي أو الأسطول المخصص أو التخزين مع فريق العمليات لدينا في الرياض.",
      quoteBtn: "اطلب عرض سعر",
      whatsappBtn: "تواصل عبر واتساب",
      whatsappMsg:
        "مرحباً مؤسسة معالم المدن، أرغب في طلب عرض سعر لخدمات النقل واللوجستيات.",
    },
    servicesPage: {
      eyebrow: "خدماتنا",
      title: "حلول لوجستية وأسطول نقل متكامل",
      subtitle:
        "خدمات نقل داخلي شاملة، وعقود مركبات مخصصة، ونقل مبرد ومجمد، وحلول تخزين في جميع أنحاء المملكة.",
      enquireBtn: "استفسر عن هذه الخدمة",
      sections: [
        {
          id: "domestic",
          tag: "01 / الشحن عبر المملكة",
          title: "النقل الداخلي",
          description:
            "تقدم مؤسسة معالم المدن حلول نقل داخلي موثوقة للشركات بمختلف أحجامها في جميع أنحاء المملكة العربية السعودية، مع التركيز على سرعة الاستلام وكفاءة التشغيل والالتزام التام بمواعيد التسليم.",
          bullets: [
            "سرعة استجابة وأولوية توصيل فور استلام الشحنات",
            "تغطية شاملة للمدن الرئيسية والمناطق الصناعية في المملكة",
            "باقات خدمات تجارية وتجزئة تنافسية",
          ],
          image: "/images/hero-domestic.webp",
          whatsappMsg: "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن خدمة النقل الداخلي.",
        },
        {
          id: "dedicated",
          tag: "02 / عقود النقل",
          title: "خدمات المركبات المخصصة",
          description:
            "تعد خدمة المركبات المخصصة من خدماتنا المميزة، حيث نوفر أسطولاً مخصصاً من المركبات بأعلى المواصفات والتجهيزات لضمان توصيل آمن ومباشر إلى نقطة الاستخدام وفق جدولك التشغيلي.",
          bullets: [
            "عقود نقل للشركات بمختلف أحجامها",
            "ترتيبات أسطول مخصص وتوزيع مركبات حسب الطلب",
            "نقل آمن ومجهز بأعلى معايير الحماية",
            "مرونة كاملة في مواعيد ومتطلبات التسليم",
          ],
          image: "/images/hero-fleet.webp",
          whatsappMsg:
            "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن خدمات المركبات المخصصة.",
        },
        {
          id: "warehousing",
          tag: "03 / التخزين والتوزيع",
          title: "التخزين والتوزيع",
          description:
            "سواء كنت تبحث عن حل تخزيني اقتصادي لشركتك أو مساحات تخزين مخصصة، توفر معالم المدن مستودعات عالية الجودة وخدمات تخزين وتوزيع للشركات والأفراد بإدارة فريق عمل كفء.",
          bullets: [
            "ترتيبات تخزين مخصصة حسب نوع وحجم المخزون",
            "حلول تخزين مرنة للشركات والأفراد",
            "دعم توزيع منظم وسريع إلى مختلف الوجهات",
          ],
          image: "/images/hero-warehouse.webp",
          whatsappMsg:
            "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن خدمات التخزين والتوزيع.",
        },
        {
          id: "refrigerated",
          tag: "04 / سلسلة التبريد",
          title: "النقل المبرد والمجمد",
          description:
            "نحافظ على سلامة البضائع الحساسة للحرارة في مختلف ظروف المملكة المناخية عبر أسطولنا المجهز بوحدات التبريد والتجميد، والمناسب للأغذية والحلويات والأدوية والمستلزمات الطبية.",
          bullets: [
            "شاحنات ومقطورات مبردة ومجمدة متحكم بدرجة حرارتها",
            "متوفرة ضمن فئات دينا، FSR، لوري/FTR، والتريلات",
            "الحفاظ التام على درجة الحرارة من التحميل حتى التسليم",
          ],
          image: "/images/service-refrigerated.webp",
          whatsappMsg:
            "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن النقل المبرد والمجمد.",
        },
        {
          id: "dry-cargo",
          tag: "05 / البضائع التجارية",
          title: "نقل البضائع الجافة",
          description:
            "خيارات نقل متعددة تشمل الصناديق الجافة المغلقة والشاحنات المفتوحة لنقل البضائع التجارية، والسلع الاستهلاكية، ومخزون التجزئة، والشحن العام بأعلى درجات الأمان.",
          bullets: [
            "خيارات صندوق جاف، ستارة جانبية، ونقل مفتوح",
            "سعات متدرجة من شاحنات التوزيع الخفيفة إلى المقطورات",
            "تحميل وتثبيت آمن ووصول دقيق في الموعد",
          ],
          image: "/images/service-drycargo.webp",
          whatsappMsg:
            "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن نقل البضائع الجافة.",
        },
        {
          id: "heavy-fleet",
          tag: "06 / النقل الثقيل",
          title: "حلول الأسطول الثقيل",
          description:
            "حلول مصممة للمعدات الصناعية والإنشائية والحمولات الثقيلة، تشمل التريلات، واللوريات، والسطحات، واللوبد، وشاحنات البوم المزودة برافعات.",
          bullets: [
            "تريلات سطحات، لوبد، ستارة، ومفتوحة للأحمال الثقيلة",
            "شاحنات بوم للرفع والنقل المباشر إلى مواقع العمل",
            "سائقون محترفون وتنسيق دقيق لمسارات النقل الثقيل",
          ],
          image: "/images/service-heavy.webp",
          whatsappMsg:
            "مرحباً مؤسسة معالم المدن، أرغب في الاستفسار عن حلول الأسطول الثقيل.",
        },
      ],
      fleetTable: {
        eyebrow: "مصفوفة الأسطول",
        title: "فئات ومواصفات الأسطول",
        subtitle:
          "اختر من بين أسطولنا المملوك من الشاحنات والمقطورات بالإضافة إلى القدرة المساندة عبر كافة الفئات.",
        colVehicle: "فئة المركبة",
        colTypes: "الأنواع المتوفرة",
        colAction: "استفسار",
        bookBtn: "اطلب عرض سعر",
        rows: [
          {
            vehicle: "دينا (Dyna)",
            types: ["مجمد", "مبرد", "صندوق جاف", "مفتوح"],
          },
          {
            vehicle: "FSR",
            types: ["مجمد", "مبرد", "صندوق جاف", "مفتوح"],
          },
          {
            vehicle: "لوري / FTR",
            types: ["مجمد", "مبرد", "صندوق جاف", "مفتوح"],
          },
          {
            vehicle: "التريلات (Trailers)",
            types: [
              "مجمد",
              "مبرد",
              "صندوق جاف",
              "ستارة",
              "لوبد",
              "سطحة",
              "مفتوح",
            ],
          },
          {
            vehicle: "شاحنات بوم (Boom Trucks)",
            types: ["جميع الأنواع"],
          },
        ],
      },
      quality: {
        eyebrow: "معايير التشغيل",
        title: "إدارة الجودة",
        description:
          "تقديم الجودة والسلامة والموثوقية في الوقت المحدد لتلبية احتياجات عملائنا. نقوم بتقييم قيمة كل مشروع وتحسين إدارة المخاطر الفعالة لفهم متطلبات أعمالكم وتقديم حلول لوجستية قياسية أو مخصصة بأسعار تنافسية.",
        pillars: [
          "السلامة والموثوقية أولاً",
          "إدارة فعالة للمخاطر",
          "أسعار تنافسية وشفافة",
          "حلول لوجستية مخصصة",
          "تطوير وتأهيل مستمر للموظفين",
          "توسيع شبكة العمليات في المملكة",
        ],
      },
    },
    aboutPage: {
      eyebrow: "عن معالم المدن",
      title: "مدفوعون بالموثوقية، راسخون بالثقة",
      subtitle:
        "مؤسسة وطنية سعودية متخصصة في النقل البري والخدمات اللوجستية والتخزين، تعمل باحترافية وإشراف مباشر لخدمة قطاع الأعمال.",
      intro: {
        eyebrow: "نبذة عن المؤسسة",
        title: "من نحن",
        paragraphs: [
          "مؤسسة معالم المدن للنقليات والخدمات اللوجستية هي مؤسسة مبتكرة متخصصة في خدمات النقل الداخلي، واللوجستيات، والتخزين في المملكة العربية السعودية، بإدارة وإشراف مباشر يمتلك خبرات طويلة في هذا المجال.",
          "هدفنا واضح وقوي: أن نكون من أكثر مزودي خدمات النقل موثوقية وتكلفة مناسبة في المملكة العربية السعودية، وأن نُحدث أثراً إيجابياً في أعمال عملائنا، مع بناء علاقات طويلة الأمد مع كبرى الشركات والعملاء في السوق المحلي.",
          "يتمتع فريق خبرائنا في جميع مستويات الخدمة بقدرة عالية على التواصل والخبرة الميدانية، مما يقلص زمن الاستجابة ويضمن تسليماً دقيقاً في جميع الأوقات. كما نركز على العمل الجماعي، وخدمة العملاء، والتحديثات التقنية المستمرة لعملياتنا ومعداتنا اللوجستية.",
        ],
      },
      visionMission: {
        visionTitle: "رؤيتنا",
        visionText:
          "أن نكون الخيار الأول والمزود الأفضل لحلول النقل البري والدعم اللوجستي المتكامل في المملكة العربية السعودية، مع طموح مستقبلي لتوسيع نطاق خدماتنا على مستوى الشرق الأوسط.",
        missionTitle: "رسالتنا",
        missionText:
          "تقديم حلول سلاسل إمداد مبتكرة وموثوقة وذات قيمة مضافة في المملكة من خلال فهم احتياجات العملاء وتقديم أفضل الحلول اللوجستية بالجمع الأمثل بين الموارد البشرية والمالية.",
      },
      values: {
        eyebrow: "مبادئنا",
        title: "قيمنا الأساسية",
        items: [
          {
            title: "العمل الجماعي",
            description: "فريق واحد متكامل عبر غرف العمليات والسائقين وخدمة العملاء.",
          },
          {
            title: "التمكين",
            description: "تزويد كوادرنا بالأدوات والصلاحيات اللازمة لحل التحديات بسرعة.",
          },
          {
            title: "المسؤولية",
            description: "تحمل المسؤولية الكاملة عن كل شحنة وموعد تسليم والتزام تعاقدي.",
          },
          {
            title: "العناية المسؤولة",
            description: "حماية سلامة البضائع والالتزام بأنظمة السلامة المرورية والتشغيلية.",
          },
          {
            title: "التركيز على العميل",
            description: "تصميم حلول مرنة ومستجيبة لمتطلبات كل عميل بدقة.",
          },
          {
            title: "الشفافية",
            description: "تواصل واضح وتسعير صادق وتعامل منفتح مع العملاء والشركاء.",
          },
          {
            title: "الموثوقية والأمانة",
            description: "بناء علاقات مستدامة قائمة على النزاهة والصدق والوفاء بالالتزامات.",
          },
          {
            title: "الاحترافية",
            description: "تهيئة بيئة عمل تحفز الكفاءات وتطور مهاراتهم لتقديم أفضل أداء.",
          },
        ],
      },
      fleet: {
        eyebrow: "القدرة التشغيلية للأسطول",
        title: "شاحنات ومقطورات مملوكة",
        description:
          "نمتلك أسطولاً متنوعاً من الشاحنات والمقطورات—تشمل دينا، FSR، لوري/FTR، تريلات ثقيلة، وشاحنات بوم—مدعومة بأسطول إضافي من الناقلين المتعاقدين ومركبات التأجير لتلبية كافة احتياجات العملاء.",
        highlights: [
          "شاحنات ومقطورات مملوكة",
          "شبكة ناقلين وتأجير مساندة",
          "مجمد، مبرد، صندوق جاف، ومفتوح",
          "سطحات، لوبد، ستارة، وشاحنات بوم",
        ],
      },
      transportationSummary: {
        eyebrow: "نطاق الخدمات",
        title: "خدمات النقل والمركبات المخصصة",
        description:
          "تشمل خدمات النقل في مؤسسة معالم المدن عقود النقل للشركات بمختلف أحجامها، المصممة لتلبية متطلبات العملاء مع التركيز على سرعة التوصيل وتوفير مختلف أنواع وأحجام المركبات.",
        cta: "استكشف جميع الخدمات",
      },
      commitment: {
        eyebrow: "الالتزام بالجودة والعملاء",
        title: "تجاوز توقعات العملاء في كل رحلة",
        description:
          "نلتزم بتقديم الجودة والسلامة والموثوقية في الوقت المحدد. ومن خلال تقييم المشاريع وإدارة المخاطر بفعالية، نوفر حلولاً قياسية ومخصصة بأسعار تنافسية، مدعومة بالتطوير المستمر لموظفينا وشبكتنا في المملكة.",
      },
      future: {
        eyebrow: "تطلعاتنا",
        title: "توجهاتنا المستقبلية",
        subtitle:
          "بينما نواصل خدمة الاقتصاد السعودي الديناميكي، تتركز أهدافنا المستقبلية طويلة المدى على النمو المستدام والريادة الإقليمية:",
        items: [
          {
            title: "توسيع الأعمال الحالية",
            description: "توسيع نطاق الأسطول المحلي ومساحات التخزين والتغطية بين مدن المملكة.",
          },
          {
            title: "شراكات استراتيجية ومشاريع مشتركة",
            description: "تكوين تحالفات ومشاريع مشتركة جديدة في مجالات النقل واللوجستيات الأساسية.",
          },
          {
            title: "التنويع نحو القطاعات الواعدة",
            description: "التوسع في قطاعات صناعية ولوجستية متقدمة وذات نمو مرتفع.",
          },
          {
            title: "نمو مؤسسي مستدام",
            description: "تحقيق نمو مستدام يعزز القيمة طويلة الأمد للشركاء والعملاء.",
          },
        ],
      },
    },
    quoteModal: {
      title: "طلب عرض سعر للنقل واللوجستيات",
      subtitle:
        "اختر الخدمة وفئة المركبة لإرسال استفسارك مباشرة عبر واتساب أو البريد الإلكتروني.",
      nameLabel: "اسم الشركة / المسؤول",
      namePlaceholder: "مثال: عبدالله الراشد",
      serviceLabel: "الخدمة المطلوبة",
      vehicleLabel: "فئة المركبة",
      routeLabel: "المسار / تفاصيل الشحنة",
      routePlaceholder: "مثال: من الرياض إلى جدة، بضائع مبردة، رحلتان أسبوعياً",
      sendWhatsApp: "إرسال عبر واتساب",
      sendEmail: "إرسال عبر البريد",
      services: [
        "النقل الداخلي",
        "خدمات المركبات المخصصة",
        "التخزين والتوزيع",
        "النقل المبرد والمجمد",
        "نقل البضائع الجافة",
        "حلول الأسطول الثقيل",
      ],
      vehicles: [
        "دينا (مجمد / مبرد / جاف / مفتوح)",
        "FSR (مجمد / مبرد / جاف / مفتوح)",
        "لوري / FTR (مجمد / مبرد / جاف / مفتوح)",
        "تريلا (مجمد / مبرد / جاف / ستارة / لوبد / سطحة)",
        "شاحنة بوم",
        "غير متأكد / أحتاج توصية",
      ],
    },
    footer: {
      description:
        "خدمات نقل بري موثوقة، وحلول أسطول مخصصة، وخدمات تخزين وتوزيع في جميع أنحاء المملكة العربية السعودية.",
      quickLinks: "روابط سريعة",
      servicesTitle: "الخدمات الرئيسية",
      contactTitle: "بيانات التواصل",
      rights: "مؤسسة معالم المدن للنقليات والخدمات اللوجستية. جميع الحقوق محفوظة.",
      locationLabel: "الموقع",
      phoneLabel: "الهاتف",
      emailLabel: "البريد الإلكتروني",
    },
    whatsappFloat: {
      tooltip: "تواصل معنا عبر واتساب",
      defaultMsg:
        "مرحباً مؤسسة معالم المدن للنقليات والخدمات اللوجستية، أرغب في الاستفسار عن خدماتكم.",
    },
  },
} as const;
