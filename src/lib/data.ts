export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  iconName: string;
  image: string;
  features: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  slug: string;
  client: string;
  location: string;
  year: string;
  shortDescription: string;
  image: string;
  gallery: string[];
  challenge: string;
  solution: string;
  results: string;
  metrics: ProjectMetric[];
  services: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

// Services Data
export const servicesData: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    shortDescription: "Premium custom web platforms engineered with Next.js, React, and server-side state for lightning speed and elite interactivity.",
    detailedDescription: "We build digital flags for your business. Our development processes prioritize performance, pixel-perfect design translation, responsive scalability, and SEO metrics to establish online dominance.",
    iconName: "Globe",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
    features: [
      "Custom Next.js & React Architectures",
      "Dynamic Content Management System (CMS) Integrations",
      "E-Commerce & High-Volume Transaction Systems",
      "Elite Performance Optimizations (95+ Lighthouse Score)",
      "Server-Side Rendering (SSR) & Dynamic Routing"
    ]
  },
  {
    id: "mobile-dev",
    title: "Mobile Application Development",
    shortDescription: "Premium native iOS & Android applications with custom design systems, smooth motion transitions, and clean offline support.",
    detailedDescription: "Our mobile solutions focus on native fluid animations, ergonomic layouts, and micro-interactions that make banking, booking, or retail applications a joy to use.",
    iconName: "Smartphone",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop",
    features: [
      "Native iOS & Android Engineering",
      "Cross-Platform Flutter & React Native Solutions",
      "Sensory Fluid Transitions & Gestures",
      "Local Caching & Offline Synchronization",
      "Secure Biometric API Integrations"
    ]
  },
  {
    id: "branding-design",
    title: "Branding & Visual Identity",
    shortDescription: "Creating cohesive, premium brand systems including typography systems, color guidelines, assets, and design principles.",
    detailedDescription: "Your brand is your promise. We establish consistent typography, harmonious color sets, unique logomarks, and detailed brand guides to ensure your message is felt at first glance.",
    iconName: "Palette",
    image: "https://images.unsplash.com/photo-1561070791-26c113006238?q=80&w=600&auto=format&fit=crop",
    features: [
      "Logo System & Vector Assets",
      "Custom Brand Typography & Grid Systems",
      "Brand Guidelines & Identity Manuals",
      "Packaging Design & Premium Print Collateral",
      "Marketing Graphics & Corporate Stationery"
    ]
  },
  {
    id: "interior-art",
    title: "Interior Art & Design",
    shortDescription: "High-end corporate workspaces and luxury residential interiors merging modern ergonomics with bespoke local architectural art.",
    detailedDescription: "Transforming environments into sensory experiences. We combine space planning, acoustic panels, custom furniture designs, lighting architectures, and premium art to echo your values in physical space.",
    iconName: "Layers",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
    features: [
      "Premium Commercial & Residential Concept Mockups",
      "3D Spatial Walkthroughs & Layout Engineering",
      "Custom Furniture & Structural Fixture Design",
      "Lighting & Acoustic Atmosphere Control",
      "Sustainably Sourced Materials & Eco-integrations"
    ]
  },
  {
    id: "landscape-design",
    title: "Exterior Garden & Landscape Design",
    shortDescription: "Bespoke outdoor environments, commercial green space plazas, and luxury resort gardens integrating Kigali's local flora.",
    detailedDescription: "Breathing natural aesthetics into corporate architecture. We craft outdoor lobbies, botanical pathways, water elements, and stone features that offer serene breathability in urban Kigali.",
    iconName: "Leaf",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop",
    features: [
      "Eco-System Sensitive Exterior Master Planning",
      "Drought-Resilient Botanical Architectures",
      "Dynamic Stone Masonry & Hardscape Layouts",
      "Bespoke Water Fountains & Lighting Systems",
      "Urban Corporate Terraces & Green Roofs"
    ]
  },
  {
    id: "printing-services",
    title: "Printing & Production Services",
    shortDescription: "High-definition publication, premium merchandise, custom architectural signage, and custom packaging boxes.",
    detailedDescription: "Translating digital precision into physical details. We employ custom paper finishes, embossing techniques, gold-foil details, and large-format printing to make your print assets feel tactile and premium.",
    iconName: "Printer",
    image: "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=600&auto=format&fit=crop",
    features: [
      "Large-Format Corporate Signage & Decals",
      "Tactile Finishes (Embossing, Debossing, UV Spot, Foil)",
      "Premium Packaging, Box Sets, and Gift Sets",
      "High-Definition Corporate Publications & Magazines",
      "Eco-Friendly Recycled Paper Stock Selections"
    ]
  }
];

// Projects Data
export const projectsData: Project[] = [
  {
    id: "kigali-tech-tower",
    title: "Kigali Tech Tower",
    category: "Interior Design",
    slug: "kigali-tech-tower",
    client: "Rwanda Innovation Hub",
    location: "Kigali, Rwanda",
    year: "2025",
    shortDescription: "Bespoke multi-story tech office redesign incorporating smart lighting, open work zones, and lush vertical gardens.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop"
    ],
    challenge: "The Rwanda Innovation Hub needed to transform 4,000 square meters of sterile corporate office space into a dynamic, inspiring headquarters for tech innovators, while incorporating eco-friendly components and local artisanal art.",
    solution: "We designed a biophilic office experience. Intertwining local bamboo structures with smart glass panels and automated LED lighting, we added suspended acoustic panels, a dedicated micro-cafeteria, and 30-meter indoor vertical green walls irrigated by greywater.",
    results: "A premium corporate tech campus. Employees reported a 40% increase in spatial satisfaction, and the project won the East Africa Green Architecture Award in late 2025.",
    metrics: [
      { label: "Floor Area", value: "4,000 sqm" },
      { label: "Energy Savings", value: "35% reduction" },
      { label: "Project Duration", value: "6 Months" },
      { label: "Satisfaction", value: "98% Positive" }
    ],
    services: ["Interior Art Design", "Spatial Architecture Planning", "Eco-Integration", "Custom Furniture Design"]
  },
  {
    id: "harambee-pay",
    title: "Harambee Pay",
    category: "Mobile Apps",
    slug: "harambee-pay",
    client: "Harambee FinTech Ltd",
    location: "Kigali, Rwanda",
    year: "2026",
    shortDescription: "A revolutionary mobile-first banking and multi-currency wallet with dynamic transitions and security controls.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop"
    ],
    challenge: "Developing a highly complex banking application that operates seamlessly on poor networks across East Africa, while providing a clean, Stripe-like user interface with complete biometric security.",
    solution: "We engineered a clean mobile app using a state-of-the-art design language. We established micro-animations using Framer Motion (for web) and React Native Reanimated (for mobile), and built an ultra-light local cache system to queue transfers offline.",
    results: "The application successfully processed over 5 Billion RWF in transaction volume during its launch month with a 4.9 App Store rating.",
    metrics: [
      { label: "Monthly Volume", value: "5B RWF+" },
      { label: "App Store Rating", value: "4.9/5.0" },
      { label: "Offline Queue Speed", value: "<15ms" },
      { label: "Active Users", value: "120,000+" }
    ],
    services: ["Mobile App Development", "UI/UX Architecture", "Fintech Security Integration", "Dynamic Design System"]
  },
  {
    id: "inzovu-eco-lodge",
    title: "Inzovu Eco Lodge",
    category: "Landscape Design",
    slug: "inzovu-eco-lodge",
    client: "Inzovu Lodges & Resorts",
    location: "Musanze, Rwanda",
    year: "2025",
    shortDescription: "A gorgeous landscape architectural project blending modern hardscapes with native volcanic flora next to Volcanoes National Park.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
    ],
    challenge: "Designing a luxury resort exterior that respects the local volcanic geography, resists heavy volcanic rainfall, and showcases indigenous plants without disturbing local mountain gorilla habitats.",
    solution: "We mapped out volcanic rock walkways using natural local basalt, created cascading rainwater filtration ponds, added elegant custom exterior lighting, and cultivated a terraced botanical garden featuring over 50 native plant species.",
    results: "A premium hospitality exterior that blends into the mist of the Virunga mountains. The lodge experienced a 100% occupancy rate throughout the peak season of 2025.",
    metrics: [
      { label: "Landscape Area", value: "1.2 Hectares" },
      { label: "Rainwater Filtered", value: "100k Liters/Mo" },
      { label: "Native Flora Species", value: "54 Varieties" },
      { label: "Eco-Rating", value: "Platinum Grade" }
    ],
    services: ["Exterior Garden & Landscape Design", "Volcanic Stonemasonry", "Lighting Design", "Rainwater Harvesting"]
  },
  {
    id: "kivu-coffee",
    title: "Kivu Reserve Coffee",
    category: "Branding",
    slug: "kivu-coffee",
    client: "Kivu Crop Cooperatives",
    location: "Rubavu, Rwanda",
    year: "2026",
    shortDescription: "Premium branding system, typography, and sustainable copper-foil packaging for single-origin specialty coffee.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1561070791-26c113006238?q=80&w=600&auto=format&fit=crop"
    ],
    challenge: "Elevating local single-origin coffee packaging to capture international high-value specialty markets in Europe and North America.",
    solution: "We crafted an organic visual brand identity, designed a custom geometric typeface inspired by traditional Imigongo art patterns, and used biodegradable copper-foil bag stock to keep coffee beans fresh while telling Rwanda's coffee story.",
    results: "Kivu Reserve Coffee successfully launched in London and New York, commanding a premium price point of 28,000 RWF per bag.",
    metrics: [
      { label: "Retail Price Boost", value: "+80% increase" },
      { label: "Distribution Hubs", value: "14 Cities" },
      { label: "Biodegradability", value: "100% Compostable" },
      { label: "Brand Equity Value", value: "1.8B RWF" }
    ],
    services: ["Branding & Visual Identity", "Packaging Design", "Custom Type Design", "Print Production Guidance"]
  },
  {
    id: "rwanda-innovates",
    title: "Rwanda Innovates Portal",
    category: "Websites",
    slug: "rwanda-innovates",
    client: "Ministry of ICT & Innovation",
    location: "Kigali, Rwanda",
    year: "2025",
    shortDescription: "A national tech innovation directory and resource portal built for high speed and accessible to all screen readers.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop"
    ],
    challenge: "Building a complex national web index containing startup databases and funding opportunities, while achieving a 100 accessibility rating for blind and visually impaired users across various screen resolutions.",
    solution: "We structured a clean React codebase using Next.js App Router, engineered keyboard-only navigation pathways, added high-contrast style sheets, and optimized server side rendering to support low-bandwidth devices.",
    results: "A highly accessible portal loaded in under 0.6 seconds. The Ministry reported an 85% increase in start-up project applications within three months.",
    metrics: [
      { label: "Page Load Time", value: "0.6 Seconds" },
      { label: "Accessibility Score", value: "100/100" },
      { label: "Traffic Surge", value: "+120% YoY" },
      { label: "Startups Indexed", value: "1,200+" }
    ],
    services: ["Website Development", "Accessibility Auditing", "Database Structuring", "SEO Architecture"]
  },
  {
    id: "muka-packaging",
    title: "Muka Organic Cosmetic Boxes",
    category: "Print Design",
    slug: "muka-packaging",
    client: "Muka Skincare Kigali",
    location: "Kigali, Rwanda",
    year: "2026",
    shortDescription: "Luxury custom-printed rigid boxes with spot UV textures and gold debossing for premium organic serums.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1561070791-26c113006238?q=80&w=600&auto=format&fit=crop"
    ],
    challenge: "Muka Skincare needed premium retail boxes that feel solid, open with an elegant vacuum slide, and convey natural ingredients without looking low-grade.",
    solution: "We designed a sturdy cardboard shell, utilized custom Spot UV finishes to create matte leaves against high-gloss backgrounds, debossed golden brand motifs, and printed using plant-based soy inks on recycled paper board.",
    results: "Created a stunning premium visual impact. Sales increased by 65% immediately after the shelf restyle.",
    metrics: [
      { label: "Shelf Sales Boost", value: "+65% in 30 Days" },
      { label: "Paper Density", value: "450 GSM Cardboard" },
      { label: "Ink Type", value: "100% Soy-based" },
      { label: "Customer Engagement", value: "+92% Positive" }
    ],
    services: ["Printing Services", "Packaging Design", "Structural Box Engineering", "Tactile Texture Mapping"]
  }
];

// Blog Data
export const blogData: BlogPost[] = [
  {
    id: "future-digital-architecture",
    title: "The Future of Digital Architecture in East Africa",
    slug: "future-digital-architecture",
    excerpt: "How modern web technologies and 3D sensory rendering are changing building designs and client pitch spaces in Kigali.",
    content: "The design industry is no longer split between digital and physical. Today, we merge web design, virtual walkthroughs, and physical architectures to construct cohesive sensory experiences. In Kigali, clients no longer evaluate building plans on simple 2D blueprints. They explore virtual lobbies rendered on fast web interfaces, check solar shadows via dynamic widgets, and customize layouts from their mobile apps. SEM-ASALAM is at the forefront of this convergence, crafting high-performance online systems alongside physical architectures to define Rwanda's modern landscape.",
    category: "Architecture & Tech",
    author: "Eng. Pacifique Mugisha",
    date: "June 25, 2026",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "why-micro-animations-matter",
    title: "Designing for Trust: Why Micro-Animations Matter",
    slug: "why-micro-animations-matter",
    excerpt: "Exploring the subtle Framer Motion details that elevate fintech and corporate sites from normal to world-class.",
    content: "When users visit Stripe, Linear, or Apple, they feel a sense of elite luxury. This response is not triggered by layout templates, but by micro-animations—the subtle color morphing of a button, the smooth layout shifts, or the soft spring-reveal of a card. These animations serve a functional purpose: they guide the eye, provide instant feedback, and convey craftsmanship. A premium website is defined by attention to details. In this article, we break down our guidelines for choosing motion durations, easing curves, and CSS animations to create interfaces that immediately build trust.",
    category: "UI/UX Design",
    author: "Amina Umutoni",
    date: "June 18, 2026",
    readTime: "4 Min Read",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "green-landscaping-kigali",
    title: "The Rise of Green Landscaping in Urban Kigali",
    slug: "green-landscaping-kigali",
    excerpt: "Integrating sustainable plant species, volcanic stones, and greywater management into corporate headquarters.",
    content: "Kigali is expanding rapidly, and with it, the necessity for green spaces. Urban landscaping is not just decorative; it lowers building temperatures, reduces rainwater runoff, and boosts employee mental health. At SEM-ASALAM, we integrate sustainable landscaping with modern structures. We combine native volcanic basalt pathways, drought-resilient vegetation, and automated greywater irrigation to create outdoor workspaces that feel beautiful, functional, and eco-friendly.",
    category: "Sustainable Design",
    author: "Christian Nsanzimana",
    date: "June 10, 2026",
    readTime: "6 Min Read",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop"
  }
];

// Testimonials Data
export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Jean-Paul Nsengimana",
    role: "Director of Innovation",
    company: "Rwanda Innovation Hub",
    quote: "SEM-ASALAM DESIGN LTD transformed our offices into a masterpiece. The biophilic design, custom furniture, and vertical gardens have redefined our work culture. Their team is professional, innovative, and highly detailed.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-2",
    name: "Sandrine Kakuze",
    role: "VP of Product",
    company: "Harambee FinTech Ltd",
    quote: "Working with SEM-ASALAM on the Harambee Pay interface was a brilliant decision. They didn't just build a mobile app; they created a cohesive, premium design system that our users love. Their engineering and design standard is world-class.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "test-3",
    name: "Olivier Mucyo",
    role: "Managing Director",
    company: "Inzovu Eco Lodges",
    quote: "The landscape architecture designed by SEM-ASALAM at our resort in Musanze has left our guests in awe. The integration of local volcanic rock and botanical flora is seamless. Truly, they designed solutions that elevated our brand equity.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  }
];

// FAQ Data
export const faqsData: FAQ[] = [
  {
    id: "faq-1",
    question: "What industries does SEM-ASALAM DESIGN LTD specialize in?",
    answer: "We are a multidisciplinary agency operating at the intersection of Design and Technology. We specialize in custom Website and Mobile App Development, Corporate Branding, Large-Format/TACTILE Printing, High-End Interior Workspace Redesign, and Sustainable Landscape Architecture. This blend allows us to craft unified experiences across both physical and digital assets."
  },
  {
    id: "faq-2",
    question: "How long does a typical corporate website or mobile app project take?",
    answer: "A standard custom Next.js corporate website takes between 4 to 8 weeks, depending on complexity. Mobile applications average 8 to 16 weeks, which covers UX design, high-fidelity mockups, native/cross-platform frontend coding, secure API integrations, and quality assurance testing."
  },
  {
    id: "faq-3",
    question: "Do you integrate content management systems (CMS) for easy editing?",
    answer: "Yes. All our digital projects are built with future-proof scalability. We typically integrate headless CMS platforms like Sanity, Payload CMS, or Strapi. This allows your team to easily publish blogs, modify projects, and update pricing without altering the underlying Next.js code."
  },
  {
    id: "faq-4",
    question: "How does the interior and landscape design process work?",
    answer: "Our spatial design follows a rigorous 3-phase path: (1) Discovery & 3D Spatial Walkthroughs to align on style and space limits, (2) Materials & Sourcing where we select high-end local materials like volcanic basalt, sustainable bamboo, and premium textiles, and (3) Site Supervision & Delivery, where our engineers oversee construction to guarantee the execution matches the concept."
  },
  {
    id: "faq-5",
    question: "Where is SEM-ASALAM based, and do you work internationally?",
    answer: "Our main creative studio is located in Kigali, Rwanda. While we serve premium corporate clients across East Africa, we also build digital solutions and brand systems for international businesses in Europe, North America, and beyond."
  }
];

// Careers Data
export const careersData: Career[] = [
  {
    id: "ux-architect",
    title: "Senior UI/UX Architect",
    department: "Digital Design Studio",
    location: "Kigali, Rwanda (Hybrid)",
    type: "Full-time",
    description: "Join our creative team to lead design research, construct complex design systems, and design premium mobile and web user interfaces for global companies.",
    requirements: [
      "5+ years of experience designing premium web/mobile systems",
      "Stunning portfolio showcasing Stripe/Apple-like layouts and micro-interactions",
      "Expert knowledge of Figma, typography, and motion systems",
      "Familiarity with frontend frameworks (React/Next.js layout mechanics)"
    ],
    responsibilities: [
      "Lead user research and wireframing for complex fintech projects",
      "Develop cohesive brand design guidelines and dynamic mockups",
      "Collaborate directly with Next.js engineers to verify animations and layout precision",
      "Mentor junior designers and present design systems to corporate clients"
    ]
  },
  {
    id: "nextjs-engineer",
    title: "Senior Next.js / React Engineer",
    department: "Technology Division",
    location: "Kigali, Rwanda (Hybrid)",
    type: "Full-time",
    description: "Lead the frontend architecture of our web systems, write premium TypeScript layouts, compile custom CSS Modules, and implement high-performance animations with Framer Motion.",
    requirements: [
      "4+ years of React / Next.js app router experience",
      "Expert skills in Vanilla CSS, CSS Modules, CSS transitions, and Responsive styling",
      "Proven experience optimizing sites to 95+ Lighthouse performance scores",
      "Strong skills in Framer Motion, animations, and semantic accessibility (WCAG)"
    ],
    responsibilities: [
      "Develop custom Next.js platforms from high-fidelity Figma mockups",
      "Build modular dynamic routes and integrate headless APIs",
      "Ensure fast page rendering, image caching, and strict SEO compliance",
      "Review code quality, implement security standards, and support deployment setups"
    ]
  },
  {
    id: "interior-designer",
    title: "Senior Interior & Spatial Designer",
    department: "Spatial Design Division",
    location: "Kigali, Rwanda (On-site)",
    type: "Full-time",
    description: "Design premium corporate offices, spatial luxury lobbies, and botanical lounges that merge local stone patterns with modern structural trends.",
    requirements: [
      "5+ years of interior design and spatial architecture experience",
      "Stunning portfolio of commercial office projects or high-end hospitality designs",
      "Mastery of SketchUp, AutoCAD, Revit, or V-Ray rendering tools",
      "Deep understanding of materials, local sourcing, and lighting layouts"
    ],
    responsibilities: [
      "Create 3D structural layouts, space planning grids, and color schemes",
      "Draft custom furniture layouts and material lists using local volcanic stones and woods",
      "Present spatial renders and walk clients through 3D renders",
      "Conduct site visits to verify building quality and alignment with blueprints"
    ]
  }
];
