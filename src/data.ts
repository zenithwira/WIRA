import { IMG } from "./assets";

export const NAV = [
  { path: "/", label: "Home" },
  { path: "/work", label: "Work" },
  { path: "/capabilities", label: "Capabilities" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

export type Capability = {
  id: "manufacturing" | "product-experiences" | "catalogues" | "b2b" | "corporate" | "custom";
  n: string;
  title: string;
  short: string;
  problem: string;
  build: string[];
  example: string;
  exampleLink?: { label: string; href: string };
};

export const CAPABILITIES: Capability[] = [
  {
    id: "manufacturing",
    n: "01",
    title: "Manufacturing Websites",
    short: "Sophisticated digital platforms that help manufacturers present their products, capabilities and business information.",
    problem:
      "Many manufacturers have strong products but a website that reads like a price list. Buyers can't quickly see what is made, how it is made, or how to start a conversation.",
    build: [
      "Product and category architecture built around how buyers search",
      "Capability and process storytelling",
      "Clear enquiry routes for each product line",
    ],
    example: "Both Meridian and FORZA are manufacturing-oriented website demonstrations.",
    exampleLink: { label: "See the work", href: "/work" },
  },
  {
    id: "product-experiences",
    n: "02",
    title: "Interactive Product Experiences",
    short: "Custom interfaces that let visitors explore product options, variations and customization.",
    problem:
      "Customizable products are hard to explain in a PDF. Buyers want to see colours, trims and placements change before they commit to a conversation.",
    build: [
      "Product configurators with live visual feedback",
      "Front / back views and option states that stay consistent",
      "A summary that carries into the enquiry",
    ],
    example: "Meridian's garment customization and FORZA's football studio are working examples — try recreations of both.",
    exampleLink: { label: "Try the experiences", href: "/lab" },
  },
  {
    id: "catalogues",
    n: "03",
    title: "Digital Catalogues",
    short: "Interactive product presentation that makes browsing more engaging and convenient.",
    problem:
      "Static catalogues are easy to lose and hard to browse on a phone. A digital catalogue keeps the feel of a printed one with navigation people actually use.",
    build: [
      "Flipbook-style catalogues with page controls and touch support",
      "Mobile-first single-page presentation",
      "Product pages that link to enquiries",
    ],
    example: "Meridian ships six interactive catalogues and FORZA a field-guide flipbook; a sample flipbook is on the home page.",
    exampleLink: { label: "Open the sample catalogue", href: "/lab" },
  },
  {
    id: "b2b",
    n: "04",
    title: "B2B Enquiry Experiences",
    short: "Purposeful digital journeys that make it easier for buyers to understand offerings and submit enquiries.",
    problem:
      "Generic contact forms lose the context of what a buyer wanted. Better journeys capture product interest, quantities and requirements in a structured way.",
    build: [
      "Guided request-for-quote flows",
      "Context-aware enquiry forms",
      "Clear validation and helpful error states",
    ],
    example: "The enquiry composer on our contact page shows the validation and error states we build.",
    exampleLink: { label: "Start a project", href: "/contact" },
  },
  {
    id: "corporate",
    n: "05",
    title: "Corporate Websites",
    short: "Professional digital platforms designed to communicate a business's identity and value.",
    problem:
      "A company's website is often the first impression a serious buyer gets. It should feel as considered as the business behind it.",
    build: [
      "Brand-led design systems",
      "Clear structure for who you are, what you do and how to reach you",
      "Fast, accessible, responsive builds",
    ],
    example: "This website is our own example of the approach.",
  },
  {
    id: "custom",
    n: "06",
    title: "Custom Digital Experiences",
    short: "Purpose-built interactive experiences that combine design, technology and functionality.",
    problem:
      "Some ideas don't fit a template — a scroll-driven product story, a visual explorer, an interactive explainer. We design and build these end to end.",
    build: [
      "Scroll-linked storytelling",
      "Bespoke interactions with touch and keyboard support",
      "Performance-minded motion that respects reduced-motion settings",
    ],
    example: "The scroll sequence and the hero on this site are examples.",
    exampleLink: { label: "Try the experiences", href: "/lab" },
  },
];

export type Project = {
  id: "meridian" | "forza";
  name: string;
  blurb: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  live: string;
  loom: string;
  note: string;
};

export const PROJECTS: Project[] = [
  {
    id: "meridian",
    name: "Meridian Athletic Works",
    blurb:
      "A manufacturing-focused website concept for a sportswear maker, built around buyers: collection browsing, a 360° garment customization studio, six interactive digital catalogues and a structured quotation enquiry.",
    image: IMG.meridianPreview,
    imageAlt: "Preview of the Meridian Athletic Works website home page with the headline 'Engineered for the game.'",
    highlights: [
      "Front and back garment views",
      "Colour, collar, pattern and fit customization",
      "Club shield / logo placement with draggable logo, name and number",
      "Neck label and finishing options",
      "Interactive hardcover digital catalogues (flipbook)",
      "Structured B2B quotation enquiry",
    ],
    live: "https://meridian-brown-theta.vercel.app/",
    loom: "https://www.loom.com/share/80bd77ae31b44f839e446787f54d5abe",
    note: "Independent demonstration project — not confirmed paid client work.",
  },
  {
    id: "forza",
    name: "FORZA Athletic Manufacturing",
    blurb:
      "A football-first manufacturing website concept with teamwear as a secondary range. It explains football construction, materials and the brief-to-dispatch process in plain language for international buyers, with its own football Customization Studio.",
    image: IMG.forzaPreview,
    imageAlt: "Preview of the FORZA Athletic Manufacturing website home page with the headline 'Engineered for the game. Built for performance.'",
    highlights: [
      "Five football collections with a clear specification path",
      "Customization Studio: panel design, colours, branding, drag-to-rotate ball",
      "Football construction and materials explained visually",
      "'Inside the Build' field guide flipbook",
      "Quality checks and nine-step brief-to-dispatch process",
      "Request-a-quote enquiry that stays unsent until the buyer sends it",
    ],
    live: "https://forza-lovat.vercel.app/",
    loom: "https://www.loom.com/share/e65b376c17c249b6a3cfc7ea52fa44b7",
    note: "Independent demonstration project — not confirmed paid client work.",
  },
];

export const PROCESS = [
  { n: "01", title: "Discover", text: "We start by understanding the business, its products and the people who need to buy from it — before a single screen is designed." },
  { n: "02", title: "Strategize", text: "We turn what we learn into a clear structure: what to say, in what order, and what each visitor should do next." },
  { n: "03", title: "Design", text: "Visual direction, typography and interaction design shaped around the brand and the way its products are presented." },
  { n: "04", title: "Develop", text: "Careful, accessible, responsive engineering — tested on real devices and input types, not just on a desktop." },
  { n: "05", title: "Deliver", text: "A finished website with a clear handover, so the business can run it with confidence." },
];

export const PRINCIPLES = [
  { title: "Purposeful design", text: "Every section earns its place by helping a visitor understand something or take a step." },
  { title: "Interactive, when it helps", text: "Interaction should make a product easier to understand — not make a page harder to use." },
  { title: "Honest presentation", text: "We describe our work as it is. Demonstration projects are labelled as demonstrations." },
  { title: "Thoughtful execution", text: "Responsive, accessible and fast. Details like focus states and reduced-motion support are part of the job." },
];

export const PROJECT_TYPES = [
  "Manufacturing website",
  "Interactive product experience",
  "Digital catalogue",
  "B2B enquiry experience",
  "Corporate website",
  "Custom digital experience",
  "Not sure yet",
];
