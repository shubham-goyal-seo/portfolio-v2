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
  { href: "#brands", label: "Companies" },
  { href: "#truemeds", label: "Truemeds" },
  { href: "#dentsu", label: "Dentsu" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const heroResults = [
  { value: "$13.1M", label: "added to ARR" },
  { value: "36%", label: "lower customer acquisition cost" },
  { value: "2x", label: "checkout conversion" },
  { value: "$3M", label: "annual budget managed" },
];

export const citations = [
  { engine: "Google AI Overviews", value: 69.1 },
  { engine: "Perplexity", value: 42 },
  { engine: "ChatGPT", value: 29.5 },
  { engine: "Gemini", value: 26.8 },
  { engine: "Copilot", value: 23.8 },
];

export type Brand = { name: string; file: string; width: number; height: number };

// Every logo is stored in public/logos, so none depends on another site.
export const brands: Brand[] = [
  { name: "Truemeds", file: "truemeds.webp", width: 141, height: 34 },
  { name: "Amazon Business", file: "amazon.webp", width: 150, height: 24 },
  { name: "P&G", file: "pg.webp", width: 62, height: 62 },
  { name: "Microsoft SMB", file: "microsoft.svg", width: 62, height: 62 },
  { name: "UNICEF UAE", file: "unicef.webp", width: 142, height: 34 },
  { name: "Marico Fittify", file: "marico.webp", width: 67, height: 58 },
  { name: "Cult Sport", file: "cultsport.webp", width: 131, height: 37 },
  { name: "Freecharge", file: "freecharge.webp", width: 114, height: 42 },
  { name: "HBR Ascend", file: "hbr.webp", width: 131, height: 37 },
  { name: "Label Ritu Kumar", file: "ritu.webp", width: 84, height: 46 },
  { name: "SUGAR Cosmetics", file: "sugar.webp", width: 130, height: 37 },
  { name: "Emami Zanducare", file: "zandu.webp", width: 64, height: 61 },
  { name: "Fox Star Studios", file: "foxstar.webp", width: 82, height: 55 },
  { name: "Charlie Banana", file: "charliebanana.webp", width: 72, height: 54 },
  { name: "PlantX", file: "plantx.webp", width: 140, height: 34 },
  { name: "Prepaze", file: "prepaze.svg", width: 140, height: 34 },
  { name: "GREedge", file: "greedge.webp", width: 139, height: 35 },
];

export const clientResults = [
  { client: "Freecharge", value: "19x", label: "organic growth for FASTag" },
  { client: "HBR Ascend", value: "295%", label: "organic session growth" },
  { client: "P&G", value: "211%", label: "organic growth for P&G Shop" },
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
