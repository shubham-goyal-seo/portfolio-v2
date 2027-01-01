export const basePath = "/portfolio-v2";
export const siteUrl = "https://shubham-goyal-seo.github.io/portfolio-v2";

export const siteConfig = {
  name: "Shubham Goyal",
  email: "goyal.shubham@outlook.com",
  phone: "+44 7464528542",
  linkedin: "https://www.linkedin.com/in/shubhamgoyal09/",
  cv: `${basePath}/Shubham-Goyal-CV.pdf`,
};

export const navLinks = [
  { href: "#truemeds", label: "Truemeds" },
  { href: "#dentsu", label: "Dentsu" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const heroResults = [
  { value: "$13.1M", label: "added to ARR" },
  { value: "36%", label: "lower customer acquisition cost" },
  { value: "2x", label: "checkout conversion" },
];

export type BusinessCase = {
  title: string;
  value: string;
  label: string;
  question: string;
  decision: string;
  result: string;
  comparison?: { label: string; value: string; share: number }[];
};

export const leadCases: BusinessCase[] = [
  {
    title: "Growing orders with small price cuts",
    value: "8%",
    label: "more orders",
    question: "Could sharper prices on generic substitutes win more orders without giving up margin?",
    decision: "Ran pricing experiments on generic medicine substitutes, cutting prices 2–3% to undercut competitors while protecting margin.",
    result: "About 6,400 more orders a month, worth about $1M in annual revenue.",
  },
  {
    title: "Getting more from existing traffic",
    value: "2x",
    label: "checkout conversion",
    question: "How could checkout turn more of the visitors we already had into customers?",
    decision: "Redesigned the checkout journey through more than 50 A/B tests, using Optimizely and an in-house framework.",
    result: "Conversion doubled over the course of the programme.",
    comparison: [
      { label: "Before", value: "0.7%", share: 50 },
      { label: "After", value: "1.4%", share: 100 },
    ],
  },
  {
    title: "Testing brand spend before scaling it",
    value: "564K",
    label: "added sessions",
    question: "Does brand activity create demand we can measure, city by city?",
    decision: "Led a six-city branding pilot, measured against statistically matched control cities.",
    result: "The pilot also added about 21,800 app installs.",
  },
];

export const briefCases = [
  {
    title: "Winning back lapsed customers",
    summary: "Used churn tracking to trigger WhatsApp campaigns for customers who had stopped ordering. Churn fell by 3–4%.",
  },
  {
    title: "Scaling content without adding engineering load",
    summary: "Built a content management system and an AI-based content engine covering 250,000 pages. Publishing went from 45 minutes to one click.",
  },
  {
    title: "Improving margin through customer education",
    summary: "Launched “Know Your Medicine” explainer videos. Generic substitution rose 12.8 percentage points and margin rose 8.6.",
  },
];

export const clientResults = [
  { client: "Freecharge", value: "19x", label: "organic growth for FASTag" },
  { client: "HBR Ascend", value: "295%", label: "organic session growth" },
  { client: "P&G Shop", value: "211%", label: "organic growth" },
  { client: "GREedge", value: "200%", label: "increase in organic traffic contribution" },
  { client: "Amazon Business", value: "186%", label: "non-branded traffic growth" },
];

export const timeline = [
  {
    date: "Sep 2026 – Aug 2027",
    title: "Full-Time MBA",
    company: "Imperial Business School, London",
    desc: "Business strategy, pricing, analytics, corporate finance and economics. Imperial Diversity Scholarship.",
  },
  {
    date: "Jan 2025 – Aug 2026",
    title: "Organic Growth Lead",
    company: "Truemeds, Mumbai",
    desc: "Led the growth squad, its budget and the annual growth operating plan.",
  },
  {
    date: "Jan 2023 – Dec 2024",
    title: "Senior Manager, Organic Growth",
    company: "Truemeds, Mumbai",
    desc: "Set up the growth function, then redesigned checkout and the website architecture.",
  },
  {
    date: "Jan 2022 – Dec 2022",
    title: "Business Strategy Manager",
    company: "Dentsu India (Merkle Sokrati), Pune",
    desc: "Owned growth strategy for 11 clients and mentored 28 analysts.",
  },
  {
    date: "Jan 2020 – Dec 2021",
    title: "Senior Business Analyst",
    company: "Dentsu India (Merkle Sokrati), Pune",
    desc: "Built the forecast model and end-to-end client analytics.",
  },
  {
    date: "Aug 2016 – Jun 2020",
    title: "BTech, Mechanical Engineering",
    company: "BML Munjal University, Gurugram",
    desc: "CGPA 8.23 out of 10. Vice-President of the BMU Savera Club.",
  },
];

export const clients = [
  "Amazon Business", "P&G", "Microsoft SMB", "UNICEF UAE", "Marico Fittify", "Freecharge",
  "HBR Ascend", "Cult Sport", "SUGAR Cosmetics", "Label Ritu Kumar", "Emami Zanducare",
  "Fox Star Studios", "Charlie Banana", "PlantX", "Prepaze", "GREedge",
];

export const recognition = [
  {
    title: "Inkspell mCube Award 2025",
    desc: "Best Digital Marketing for Healthcare Enterprise, for Truemeds.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7375134972799574016/",
    linkLabel: "See the award post",
  },
  {
    title: "Similarweb Digital 100, 2026",
    desc: "Truemeds ranked #8 in Health among the fastest-growing digital brands.",
    link: "https://www.linkedin.com/posts/shubhamgoyal09_months-of-this-will-show-impact-next-quarter-activity-7420264839681339392-jNpD",
    linkLabel: "See the ranking post",
  },
  {
    title: "Guest lecture, Christ University",
    desc: "Search strategy and digital careers, for marketing students.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:6899341658799124480/",
    linkLabel: "See the lecture post",
  },
];
