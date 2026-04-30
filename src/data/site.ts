export type Course = {
  slug: string;
  title: string;
  description: string;
  price: string;
  level: string;
  outcomes: string[];
  cta: string;
};

export const courses: Course[] = [
  {
    slug: "ai-for-beginners",
    title: "AI for beginners",
    description:
      "A practical introduction to prompts, AI tools, and high-leverage workflows for everyday work.",
    price: "$149",
    level: "Starter",
    outcomes: [
      "Use ChatGPT productively every day",
      "Build a personal AI workflow",
      "Understand where AI saves time immediately",
    ],
    cta: "Join beginner cohort",
  },
  {
    slug: "vibe-coding-with-ai",
    title: "Vibe Coding with AI",
    description:
      "Ship features faster with AI-assisted development, debugging, and product iteration.",
    price: "$249",
    level: "Builder",
    outcomes: [
      "Turn product ideas into working code",
      "Use AI for debugging and refactoring",
      "Create a repeatable build workflow",
    ],
    cta: "Book coding track",
  },
  {
    slug: "automation-with-ai",
    title: "Automation with AI",
    description:
      "Design AI automations that reduce manual work across operations, content, and sales.",
    price: "$199",
    level: "Operator",
    outcomes: [
      "Map repetitive tasks worth automating",
      "Design simple no-code AI automations",
      "Connect workflows to business outcomes",
    ],
    cta: "Start automating",
  },
];

export const coreOutcomes = [
  "Write stronger prompts and reusable prompt frameworks",
  "Build AI workflows for content, research, ops, and code",
  "Use AI-assisted coding tools to prototype and ship faster",
  "Identify automation wins that actually matter to revenue and time",
];

export const testimonials = [
  {
    name: "Lena Hart",
    role: "Operations Lead, mock client",
    quote:
      "We left the workshop with three live automations and a clear adoption plan for the team.",
  },
  {
    name: "Marcus Vale",
    role: "Founder, mock client",
    quote:
      "The coding track removed weeks of hesitation. We shipped our first AI feature in two days.",
  },
  {
    name: "Nora Kim",
    role: "Consultant, mock client",
    quote:
      "The beginner program made AI practical. I now use it daily for client delivery and research.",
  },
];

export const pricingPlans = [
  {
    name: "Starter Cohort",
    price: "$149",
    description: "For individuals who want a fast, guided entry into AI tools.",
    features: ["90-minute live session", "Templates and playbooks", "Email follow-up"],
    cta: "Join a cohort",
    href: "/book",
    highlight: false,
  },
  {
    name: "Builder Intensive",
    price: "$249",
    description: "For makers and freelancers who want AI-assisted coding leverage.",
    features: ["Hands-on build session", "Prompt-to-product workflow", "Practical coding demos"],
    cta: "Reserve a seat",
    href: "/book?course=vibe-coding-with-ai",
    highlight: true,
  },
  {
    name: "Company Workshop",
    price: "Custom",
    description: "For teams that need tailored AI training, strategy, and implementation.",
    features: ["Discovery call", "Custom agenda", "Department-specific use cases"],
    cta: "Request workshop",
    href: "/company",
    highlight: false,
  },
];
