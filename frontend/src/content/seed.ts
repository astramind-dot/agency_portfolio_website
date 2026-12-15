import type { Faq, ProcessStep, Project, Service, Testimonial, Video } from "@/types/content";

// Local seed content keeps the public site complete until the content API is ready.
export const services: Service[] = [
  {
    id: "service-web",
    title: "Websites that work",
    slug: "website-design-development",
    category: "01 / Digital foundations",
    summary: "A clear, fast website that makes the next step obvious.",
    description:
      "From the first sketch to launch day, we shape a useful digital home around your customers, your team and the way your business actually works.",
    benefits: [
      "Strategy and UX",
      "Responsive development",
      "CMS-ready content",
      "Performance and SEO",
    ],
    icon: "monitor",
    sortOrder: 1,
    status: "PUBLISHED",
    seoTitle: "Website Design and Development | Astramind",
    seoDescription:
      "Strategy-led websites designed to make ambitious businesses easier to find and choose.",
  },
  {
    id: "service-search",
    title: "Search, made useful",
    slug: "search-and-seo",
    category: "02 / Sustainable growth",
    summary: "Get discovered by people already looking for what you do.",
    description:
      "We bring technical foundations, useful content and local intent together so your site can earn attention long after launch.",
    benefits: [
      "Technical SEO review",
      "Search intent mapping",
      "Content direction",
      "Local visibility",
    ],
    icon: "search",
    sortOrder: 2,
    status: "PUBLISHED",
    seoTitle: "Search and SEO | Astramind",
    seoDescription: "Practical SEO and content direction built around customer intent.",
  },
  {
    id: "service-commerce",
    title: "Commerce without friction",
    slug: "ecommerce-and-booking",
    category: "03 / Better transactions",
    summary: "Make it simple for customers to buy, book or get in touch.",
    description:
      "We connect the right storefront, booking and payment tools to a thoughtful customer journey, without adding unnecessary complexity.",
    benefits: [
      "Store and booking setup",
      "Payment integrations",
      "Product experience",
      "Operational handover",
    ],
    icon: "shopping-bag",
    sortOrder: 3,
    status: "PUBLISHED",
  },
  {
    id: "service-redesign",
    title: "A sharper second chapter",
    slug: "website-redesign",
    category: "04 / Digital foundations",
    summary: "Keep what works. Rebuild what is holding you back.",
    description:
      "We find the parts of your current experience that lose people, then design and rebuild around a clear business goal.",
    benefits: [
      "UX and content audit",
      "Brand refresh",
      "Conversion improvements",
      "Careful migration",
    ],
    icon: "refresh",
    sortOrder: 4,
    status: "PUBLISHED",
  },
  {
    id: "service-care",
    title: "A site that stays ready",
    slug: "website-care-and-hosting",
    category: "05 / Ongoing care",
    summary: "Reliable hosting, thoughtful updates and a real person to call.",
    description:
      "We take care of updates, backups, security and the small changes that keep your digital presence healthy.",
    benefits: ["Managed hosting", "Updates and backups", "Security checks", "Ongoing support"],
    icon: "shield",
    sortOrder: 5,
    status: "PUBLISHED",
  },
  {
    id: "service-experience",
    title: "Design with direction",
    slug: "digital-product-design",
    category: "06 / User experience",
    summary: "Useful, considered experiences from first click to final detail.",
    description:
      "Research, prototypes and interface systems help teams make confident decisions before investing in a full build.",
    benefits: [
      "User research",
      "Journey mapping",
      "Wireframes and prototypes",
      "Usability reviews",
    ],
    icon: "sparkles",
    sortOrder: 6,
    status: "PUBLISHED",
  },
];

export const projects: Project[] = [
  {
    id: "project-lindenberg",
    title: "Lindenberg Apotheke",
    slug: "lindenberg-apotheke",
    category: "Healthcare",
    summary: "A warmer digital front door for a local pharmacy and its community.",
    industry: "Healthcare",
    challenge:
      "Make trusted advice, essential information and pharmacy services easier to find on every device.",
    solution:
      "A calm, accessible website with a clear service hierarchy, local search foundations and an easy-to-maintain content structure.",
    outcome:
      "A more useful online experience designed around the questions customers bring to the pharmacy.",
    services: ["Website design", "Development", "SEO"],
    tags: ["Vue.js", "Tailwind CSS", "SEO"],
    coverStyle: "cover-pharmacy",
    sortOrder: 1,
    status: "PUBLISHED",
    isConcept: true,
  },
  {
    id: "project-geco",
    title: "Geco Consulting",
    slug: "geco-consulting",
    category: "Professional services",
    summary: "A confident, content-led presence for a growing advisory team.",
    industry: "Consulting",
    challenge:
      "Bring a complex set of expertise into a clear story that prospective clients can navigate.",
    solution:
      "A focused information architecture and CMS workflow that helps the team publish useful updates with confidence.",
    outcome: "A more consistent way to explain services and start informed conversations.",
    services: ["Strategy", "Website design", "Development"],
    tags: ["Laravel", "CMS", "SEO"],
    coverStyle: "cover-geco",
    sortOrder: 2,
    status: "PUBLISHED",
    isConcept: true,
  },
  {
    id: "project-caresine",
    title: "Caresine",
    slug: "caresine-commerce",
    category: "Commerce",
    summary: "A thoughtful storefront that makes product discovery feel effortless.",
    industry: "E-commerce",
    challenge:
      "Create a product journey that feels simple on mobile while supporting a growing catalogue.",
    solution:
      "A considered commerce experience with clear product information, intuitive discovery and a streamlined checkout path.",
    outcome: "A stronger foundation for product storytelling and day-to-day store operations.",
    services: ["E-commerce", "UX and UI", "Development"],
    tags: ["WooCommerce", "E-commerce", "UX"],
    coverStyle: "cover-caresine",
    sortOrder: 3,
    status: "PUBLISHED",
    isConcept: true,
  },
  {
    id: "project-azrental",
    title: "AZ Rental",
    slug: "az-rental-platform",
    category: "Property technology",
    summary: "A practical rental experience built to work just as well on the move.",
    industry: "Property",
    challenge:
      "Help people understand available options and move through rental enquiries with less friction.",
    solution:
      "A responsive experience with clear property information and a more direct enquiry flow.",
    outcome: "A digital platform designed to make each step of the rental search easier to follow.",
    services: ["Product design", "Development", "SEO"],
    tags: ["Django", "Responsive", "SEO"],
    coverStyle: "cover-rental",
    sortOrder: 4,
    status: "PUBLISHED",
    isConcept: true,
  },
];

export const videos: Video[] = [
  {
    id: "video-sample",
    slug: "studio-film-preview",
    title: "A little space for the moving image",
    description:
      "YouTube video cards are ready. Replace this preview with an approved studio film or project story.",
    category: "Studio film",
    youtubeVideoId: "M7lc1UVf-VE",
    sortOrder: 1,
    status: "PUBLISHED",
    isSample: true,
  },
];

export const faqs: Faq[] = [
  {
    id: "faq-1",
    question: "How long does a website project take?",
    answer:
      "A focused business website can often move from kickoff to launch in a few weeks. The exact timeline depends on content, approvals and the work involved; we agree a clear plan before we begin.",
    sortOrder: 1,
    status: "PUBLISHED",
  },
  {
    id: "faq-2",
    question: "Can I update the website myself?",
    answer:
      "Yes. We plan the content structure around the people who will maintain it and provide a handover. A future content dashboard is part of the product roadmap.",
    sortOrder: 2,
    status: "PUBLISHED",
  },
  {
    id: "faq-3",
    question: "Do you work with an existing website?",
    answer:
      "Absolutely. We can improve a current site, migrate it carefully or keep the parts that are already doing their job.",
    sortOrder: 3,
    status: "PUBLISHED",
  },
  {
    id: "faq-4",
    question: "What happens after launch?",
    answer:
      "We can stay involved with hosting, updates and ongoing improvements, or hand over the tools and documentation your team needs.",
    sortOrder: 4,
    status: "PUBLISHED",
  },
  {
    id: "faq-5",
    question: "Can we start with a conversation?",
    answer:
      "That is the best place to start. Tell us what you are trying to improve and we will help you work out the next step.",
    sortOrder: 5,
    status: "PUBLISHED",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "A good conversation",
    description: "We learn about your business, your customers and what needs to change.",
    note: "Listen first",
    sortOrder: 1,
    status: "PUBLISHED",
  },
  {
    number: "02",
    title: "A clear direction",
    description: "We align on the right scope, a practical plan and what success should look like.",
    note: "No surprises",
    sortOrder: 2,
    status: "PUBLISHED",
  },
  {
    number: "03",
    title: "Make it together",
    description: "We design, build and share progress so decisions stay clear along the way.",
    note: "Work in the open",
    sortOrder: 3,
    status: "PUBLISHED",
  },
  {
    number: "04",
    title: "Launch and learn",
    description: "We test the details, help you go live and stay close as the site finds its feet.",
    note: "Here when you need us",
    sortOrder: 4,
    status: "PUBLISHED",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-preview",
    quote: "A thoughtful client story will sit here once approved for this website.",
    personName: "Client name",
    role: "Role",
    company: "Company",
    isSample: true,
  },
];
