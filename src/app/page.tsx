/* eslint-disable @next/next/no-img-element */
import BrandImage from "@/components/BrandImage";
import ContactForm from "@/components/ContactForm";
import MobileNav from "@/components/MobileNav";
import {
  Trophy, TrendingUp, BadgeCheck, GraduationCap,
  FileText, BarChart3, Search,
  Mail, Phone, ArrowRight, ExternalLink,
  Briefcase, Users, DollarSign, Globe, Award,
  Sparkles, ChevronRight, Star, Compass, Tag, LineChart, ClipboardList,
  // Skills icons
  SearchCheck, AppWindow, BookOpen, Rocket, CirclePlay,
  Megaphone, HeartHandshake, Bot, Newspaper,
  Brain, LayoutGrid, Monitor, Lightbulb, Map, Target, FlaskConical, PenLine,
  Activity, Flame, MousePointerClick, Database, TestTube, Radar, Bell, Eye,
  PenSquare, SquareKanban, BarChart2,
  type LucideIcon,
} from "lucide-react";
import {
  siteConfig, heroTags, heroStats, awards, aboutFacts, brands, timeline,
  truemedsPrimaryMetrics, truemedsSecondaryMetrics, businessCases, aiCitations,
  dentsuTopMetrics, dentsuSecondaryMetrics, dentsuSystems, clientResults,
  workSamples, thoughtLeadership, skillCategories, globalExposure,
} from "@/data/portfolio";
import type { ReactNode } from "react";

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const skillIconMap: Record<string, LucideIcon> = {
  // Strategy & Commercial
  "Growth Strategy": Compass, "Pricing": Tag, "GTM Strategy": Rocket, "Forecasting": LineChart,
  "Annual Operating Plans": ClipboardList, "Market Research": FlaskConical, "Roadmapping": Map,
  // Analytics & Experimentation
  "A/B & MVT Testing": TestTube, "SQL": Database, "BigQuery": Database, "GA4": Activity,
  "Mixpanel": Flame, "Amplitude": BarChart3, "Appsflyer": Radar, "CleverTap": Bell,
  "Optimizely": TestTube, "Microsoft Clarity": Eye, "Hotjar": MousePointerClick, "Metabase": BarChart2,
  // Product & AI
  "Product Strategy": Lightbulb, "AI Product Management": Brain, "CRO": Target,
  "CMS Architecture": LayoutGrid, "Website Tech Architecture": Monitor, "Wireframing": PenLine,
  "Figma": PenSquare, "Jira": SquareKanban,
  // Growth Channels
  "SEO": SearchCheck, "ASO": AppWindow, "AEO / GEO": Bot, "SEM": Megaphone, "CRM": HeartHandshake,
  "Content Strategy": BookOpen, "YouTube Strategy": CirclePlay, "Digital PR": Newspaper,
};

const colorMap: Record<string, string> = { blue: "", green: "mn-green", purple: "mn-purple", amber: "mn-amber" };
const tagColorMap: Record<string, { bg: string; color: string }> = {
  purple: { bg: "var(--purple-l)", color: "var(--purple)" },
  blue: { bg: "var(--blue-l)", color: "var(--blue)" },
  amber: { bg: "var(--amber-l)", color: "var(--amber)" },
  green: { bg: "var(--green-l)", color: "var(--green)" },
};
const pillarColorMap: Record<string, string> = { blue: "var(--blue)", green: "var(--green)", purple: "var(--purple)", amber: "var(--amber)", pink: "#EC4899" };

const awardIcons: Record<string, ReactNode> = {
  Trophy: <Trophy size={20} />, TrendingUp: <TrendingUp size={20} />,
  BadgeCheck: <BadgeCheck size={20} />, GraduationCap: <GraduationCap size={20} />,
};
const fileIcons: Record<string, ReactNode> = {
  FileText: <FileText size={22} />, BarChart3: <BarChart3 size={22} />,
};

function MetricCard({ value, label, context, color = "blue", small }: {
  value: string; label: string; context: string; color?: string; small?: boolean;
}) {
  return (
    <div className="mcard" style={small ? { padding: 16 } : undefined}>
      <div className={`mn ${colorMap[color] || ""}`} style={small ? { fontSize: 26 } : undefined}>{value}</div>
      <div className="ml" style={small ? { fontSize: 12 } : undefined}>{label}</div>
      <div className="mc">{context}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#hero" className="nav-brand" style={{ fontFamily: "var(--ff-display)" }}>
            Shubham Goyal
          </a>
          <div className="nav-links">
            <a href="#truemeds">Truemeds</a><a href="#dentsu">Dentsu</a>
            <a href="#samples">Work Samples</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
          </div>
          <a href="#contact" className="nav-cta"><Mail size={14} /> Get in touch</a>
          <MobileNav />
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="wrap">
          <div className="hero-inner">
            <div className="hero-top">
              <div className="hero-left">
                <div className="hero-eyebrow"><span className="hero-eyebrow-dot" />Business Strategy &nbsp;&middot;&nbsp; Growth &nbsp;&middot;&nbsp; Pricing &nbsp;&middot;&nbsp; Product</div>
                <div className="hero-name-row">
                  <div className="hero-photo-container">
                    <img className="hero-photo" src="/portfolio-v2/photo.png" alt="Shubham Goyal" />
                  </div>
                  <h1 className="hero-name" style={{ fontFamily: "var(--ff-display)" }}>Shubham<br />Goyal</h1>
                </div>
                <p className="hero-role">{siteConfig.role}</p>
                <div className="hero-badge-inline">
                  <strong>Full-Time MBA, Imperial Business School</strong> &nbsp;&middot;&nbsp; London &nbsp;&middot;&nbsp; 2026–27
                </div>
                <p className="hero-bio">At health-tech platform Truemeds, I led an 11-member cross-functional squad with a $3M budget, adding $13.1M to ARR and cutting customer acquisition cost by 36%. Before that, I managed growth strategy for 11 clients at Dentsu India.</p>
                <div className="hero-tags">{heroTags.map((tag) => (<span key={tag} className="hero-tag">{tag}</span>))}</div>
              </div>
            </div>
            <div className="hero-stats">
              {heroStats.map((stat) => (
                <div key={stat.value} className="hstat">
                  <div className="hstat-n" style={{ fontFamily: "var(--ff-display)" }}>{stat.value}</div>
                  <div className="hstat-l">{stat.label}<br />{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section id="awards" className="awards-banner">
        <div className="awards-inner">
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "rgba(253,211,77,0.6)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><Award size={14} /> Recognition &amp; Awards</span>
          </div>
          <div className="awards-row">
            {awards.map((award) => (
              <div key={award.title} className="award-item">
                <div className="award-icon-wrap">{awardIcons[award.icon]}</div>
                <div><div className="award-title">{award.title}</div><div className="award-source">{award.source}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec">
        <div className="wrap-sm">
          <span className="lbl"><Users size={14} /> About Me</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>I turn growth strategy into revenue.</h2>
          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--muted)" }}>I trained as a mechanical engineer and started my career as an analyst at Dentsu India, building the forecast model that informed $4M in quarterly client budgets. Within two years I was managing growth strategy for 11 clients, including Amazon Business, P&amp;G and UNICEF UAE.</p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--muted)" }}>At Truemeds, I set up the growth function from scratch. I led engineers, marketers, writers, PR specialists and designers as one squad, working directly with the CMO and CTO. We worked on pricing, checkout, retention and brand investment as well as acquisition, and I owned the annual growth operating plan.</p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--muted)" }}>I am now studying for a Full-Time MBA at Imperial Business School in London, and looking for business strategy and growth roles. I am also interested in product management and consulting.</p>
          </div>
          <div className="about-facts">
            {aboutFacts.map((fact, i) => {
              const icons = [<GraduationCap key="g" size={16} />, <Briefcase key="b" size={16} />, <Star key="s" size={16} />, <DollarSign key="d" size={16} />];
              return (<div key={fact.label}><div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>{icons[i]} {fact.label}</div><div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{fact.value}</div></div>);
            })}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* BRANDS */}
      <section className="sec sec-alt" id="brands">
        <div className="wrap">
          <span className="lbl"><Globe size={14} /> Brand Universe</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>Brands I&apos;ve worked with</h2>
          <p className="sub">Across health-tech, e-commerce, fintech, enterprise B2B, FMCG, fashion, ed-tech and non-profit, in India, the US, Canada and the UAE.</p>
          <div className="brand-grid">
            {brands.map((brand) => (
              <div key={brand.name} className={`brand-item ${brand.primary ? "primary" : ""}`} style={brand.dark ? { background: "#000" } : undefined}>
                <BrandImage logo={brand.logo} name={brand.name} dark={brand.dark} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* TIMELINE */}
      <section className="sec" id="timeline">
        <div className="wrap-sm">
          <span className="lbl"><Briefcase size={14} /> Career &amp; Education</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>From engineering to growth strategy</h2>
          <div className="timeline-wrap">
            {timeline.map((item) => (
              <div key={item.date} className="tl-item">
                <div className={`tl-dot ${item.active ? "active" : ""}`} />
                <div className="tl-date">{item.date}</div>
                <div className="tl-title" style={{ fontFamily: "var(--ff-display)" }}>{item.title}</div>
                <div className="tl-company">{item.company}</div>
                <div className="tl-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* TRUEMEDS */}
      <section className="sec" id="truemeds" style={{ background: "linear-gradient(180deg, #F0F7FF 0%, var(--cream) 100%)" }}>
        <div className="wrap">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span className="tag tag-green"><Star size={12} /> Flagship Case</span>
            <span className="tag tag-blue">Jan 2023 – Aug 2026</span>
          </div>
          <span className="lbl"><TrendingUp size={14} /> Deep Dive</span>
          <h2 className="h2" style={{ maxWidth: 760, fontFamily: "var(--ff-display)" }}>Truemeds: building a growth function from scratch and tying it to revenue</h2>
          <p className="sub" style={{ maxWidth: 720, marginTop: 14 }}>Truemeds is an e-pharmacy backed by Sequoia, Accel and Westbridge that makes chronic healthcare more affordable in India. I joined in January 2023 to build organic growth, and my work also covered pricing, conversion, retention, brand investment and annual planning.</p>

          <div className="metric-grid-4">{truemedsPrimaryMetrics.map((m) => <MetricCard key={m.value} {...m} />)}</div>
          <div className="metric-grid-4" style={{ marginTop: 16 }}>{truemedsSecondaryMetrics.map((m) => <MetricCard key={m.label} {...m} small />)}</div>

          <div style={{ marginTop: 48 }}>
            <div className="card-plain" style={{ borderLeft: "4px solid var(--blue)", padding: 32 }}>
              <span className="lbl"><Users size={14} /> Leadership Scope</span>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--muted)", marginTop: 0 }}>I led an 11-member squad across engineering, marketing, content, PR and design, working directly with the CMO and CTO. I managed a $3M annual budget and negotiated 20+ deals with growth and production partners.</p>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--muted)", marginTop: 12 }}>I owned the annual growth operating plan and supported the CEO and CMO on Series A–C investor planning with growth-channel analysis. I also set up company-wide business analytics.</p>
            </div>
          </div>

          <div style={{ marginTop: 48 }} id="cases"><span className="lbl"><Compass size={14} /> Business Cases</span><h2 className="h2" style={{ fontSize: 26, marginBottom: 0, fontFamily: "var(--ff-display)" }}>Six decisions and what they changed</h2></div>
          <div className="pillar-grid">
            {businessCases.map((c) => (
              <div key={c.area} className={`pillar pillar-${c.color}`}>
                <div className="pillar-num" style={{ color: pillarColorMap[c.color] }}>{c.area}</div>
                <h4>{c.title}</h4>
                <dl className="bc-list">
                  <div><dt>Question</dt><dd>{c.question}</dd></div>
                  <div><dt>Decision</dt><dd>{c.decision}</dd></div>
                  <div><dt>Result</dt><dd>{c.result}</dd></div>
                </dl>
                <div className="bc-mets">{c.metrics.map((m) => (<div key={m.label} className="cs-met"><div className="cs-met-n" style={{ fontFamily: "var(--ff-display)", color: pillarColorMap[c.color] }}>{m.value}</div><div className="cs-met-l">{m.label}</div></div>))}</div>
              </div>
            ))}
          </div>

          <div className="card-plain" style={{ marginTop: 32, padding: "28px 32px" }}>
            <span className="lbl"><TrendingUp size={14} /> Organic growth as one lever</span>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75 }}>Acquisition ran alongside these decisions. Organic traffic grew 27x, from 0.4M to 10.9M monthly sessions. Rebuilding the website architecture lifted search visibility 10x, while PR programmes and AACI certification took domain authority from 28 to 73.</p>
          </div>

          <div style={{ marginTop: 48 }} id="ai-search">
            <span className="lbl"><Sparkles size={14} /> AI Engine Optimization (AEO/GEO)</span>
            <h2 className="h2" style={{ fontSize: 26, fontFamily: "var(--ff-display)" }}>Truemeds was cited across every major AI search engine</h2>
            <div style={{ marginTop: 20 }}>
              <div className="card-plain" style={{ padding: "28px 32px" }}>
                <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75, marginBottom: 20 }}>I defined brand citation probability across 3000+ prompts and built AEO/GEO strategies to optimise for next-generation search surfaces. As a result, Truemeds received citations from every major AI search engine.</p>
                <div className="metric-grid-4" style={{ marginTop: 0 }}>
                  <div className="mcard" style={{ padding: 16 }}><div className="mn" style={{ fontSize: 22 }}>69.1K</div><div className="ml" style={{ fontSize: 12 }}>Google AI Overview Citations</div></div>
                  <div className="mcard" style={{ padding: 16 }}><div className="mn mn-green" style={{ fontSize: 22 }}>29.5K</div><div className="ml" style={{ fontSize: 12 }}>ChatGPT Citations</div></div>
                  <div className="mcard" style={{ padding: 16 }}><div className="mn mn-purple" style={{ fontSize: 22 }}>42K</div><div className="ml" style={{ fontSize: 12 }}>Perplexity Citations</div></div>
                  <div className="mcard" style={{ padding: 16 }}><div className="mn mn-amber" style={{ fontSize: 22 }}>26.8K</div><div className="ml" style={{ fontSize: 12 }}>Gemini Citations</div></div>
                </div>
                <div className="ahrefs-panel">
                  <div className="ahrefs-panel-header"><span><Search size={14} /> Ahrefs: AI Citations Dashboard</span><span style={{ fontSize: 11, color: "rgba(255,255,255,0.55)" }}>Snapshot</span></div>
                  <div className="ai-cit-grid">
                    {aiCitations.map((c) => (<div key={c.source} className="ai-cit-item"><div className="ai-cit-logo"><div className={`ai-cit-logo-icon ${c.iconClass}`}>{c.icon}</div><span className="ai-cit-source">{c.source}</span></div><div className="ai-cit-num" style={{ fontFamily: "var(--ff-display)" }}>{c.value}</div><div className={`ai-cit-delta ${c.deltaType}`}>{c.delta}</div><div className="ai-cit-pages">{c.pages}</div></div>))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card-plain" style={{ marginTop: 32, padding: "28px 32px" }} id="community">
            <span className="lbl"><Users size={14} /> Community Reputation: Reddit &amp; Quora</span>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75, marginBottom: 20 }}>I led a community programme across Quora and 20+ subreddits to improve how people talked about the brand. Sentiment moved from mostly negative to mostly positive.</p>
            <div className="metric-grid-4" style={{ marginTop: 0 }}>
              <div className="mcard" style={{ padding: 16 }}><div className="mn" style={{ fontSize: 22 }}>399K+</div><div className="ml" style={{ fontSize: 12 }}>Reddit Views</div></div>
              <div className="mcard" style={{ padding: 16 }}><div className="mn mn-green" style={{ fontSize: 22 }}>887+</div><div className="ml" style={{ fontSize: 12 }}>Reddit Comments</div></div>
              <div className="mcard" style={{ padding: 16 }}><div className="mn mn-purple" style={{ fontSize: 22 }}>68</div><div className="ml" style={{ fontSize: 12 }}>Live Reddit Posts</div></div>
              <div className="mcard" style={{ padding: 16 }}><div className="mn mn-amber" style={{ fontSize: 22 }}>43</div><div className="ml" style={{ fontSize: 12 }}>Live Quora Answers</div></div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* DENTSU */}
      <section className="sec sec-alt" id="dentsu">
        <div className="wrap">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span className="tag tag-blue">Jan 2020 – Dec 2022</span>
            <span className="tag tag-purple"><Users size={10} /> 3 Years &middot; 28 Analysts Mentored</span>
          </div>
          <span className="lbl"><Briefcase size={14} /> Client Strategy</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>Dentsu India: growth strategy for 11 clients</h2>
          <p className="sub" style={{ maxWidth: 720, marginTop: 12 }}>I joined as an analyst and went on to own growth strategy for clients ranging from SMBs to Fortune top 10 companies, including Amazon Business, P&amp;G, UNICEF UAE, Marico and Freecharge.</p>
          <div className="metric-grid-3">{dentsuTopMetrics.map((m) => <MetricCard key={m.label} {...m} />)}</div>
          <div className="metric-grid-4" style={{ marginTop: 16 }}>{dentsuSecondaryMetrics.map((m) => <MetricCard key={m.label} {...m} small />)}</div>
          <div style={{ marginTop: 40 }}>
            <span className="lbl"><Sparkles size={14} /> What I built</span>
            <div className="two-col" style={{ marginTop: 16 }}>{dentsuSystems.map((sys) => (<div key={sys.title} className="card-plain"><h4>{sys.title}</h4><p>{sys.desc}</p></div>))}</div>
          </div>
          <div style={{ marginTop: 40 }} id="client-results">
            <span className="lbl"><BarChart3 size={14} /> Client Results</span>
            <div className="cr-grid">
              {clientResults.map((r) => (
                <div key={r.client} className="mcard" style={{ padding: 18 }}>
                  <div className="ml" style={{ marginBottom: 8 }}>{r.client}</div>
                  <div className="mn" style={{ fontSize: 26 }}>{r.value}</div>
                  <div className="mc">{r.label}</div>
                  {r.link && <a href={r.link} target="_blank" rel="noopener noreferrer" className="proof-link">Case study <ExternalLink size={12} /></a>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* WORK SAMPLES */}
      <section className="sec" id="samples">
        <div className="wrap">
          <span className="lbl"><FileText size={14} /> Work Samples</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>How I plan growth</h2>
          <p className="sub">Two planning documents from Truemeds that connect market analysis and forecasts to revenue and delivery.</p>
          <div className="file-list">
            {workSamples.map((s) => (
              <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer" className="file-card">
                <div className="file-icon">{fileIcons[s.icon]}</div>
                <div className="file-info"><h5>{s.title}</h5><p>{s.desc}</p></div>
                <div className="file-arrow"><ArrowRight size={18} /></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* THOUGHT LEADERSHIP */}
      <section className="sec sec-alt" id="thought-leadership">
        <div className="wrap">
          <span className="lbl"><Award size={14} /> Recognition &amp; Speaking</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>Awards and industry engagement</h2>
          <div className="metric-grid-3">
            {thoughtLeadership.map((item) => (
              <div key={item.title} className="proof-card">
                <span className="proof-tag" style={{ background: tagColorMap[item.tagColor].bg, color: tagColorMap[item.tagColor].color }}>{item.tag}</span>
                <h4>{item.title}</h4><p>{item.desc}</p>
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="proof-link">View on LinkedIn <ChevronRight size={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SKILLS */}
      <section className="sec" id="skills">
        <div className="wrap">
          <span className="lbl"><Sparkles size={14} /> Skills</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>Strategy skills, with hands-on analytics and product experience</h2>
          <p className="sub">I can build the case, run the test and read the data myself.</p>
          <div style={{ marginTop: 32 }}>
            {skillCategories.map((cat) => (
              <div key={cat.name} style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>{cat.name}</div>
                <div className="skill-chips">{cat.skills.map((s) => { const Icon = skillIconMap[s]; return (<span key={s} className="skill-chip">{Icon && <Icon size={14} />}{s}</span>); })}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* GLOBAL */}
      <section className="sec sec-alt" id="global">
        <div className="wrap">
          <span className="lbl"><Globe size={14} /> Global Exposure</span>
          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>International market experience</h2>
          <p className="sub">Growth projects with teams and clients in four countries outside India.</p>
          <div className="globe-grid">
            {globalExposure.map((item) => (<div key={item.country} className="globe-card"><div className="globe-flag">{item.flag}</div><div className="globe-country">{item.country}</div><div className="globe-desc">{item.desc}</div></div>))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CONTACT */}
      <section className="closing-section" id="contact">
        <div className="wrap closing-inner">
          <h2 style={{ fontFamily: "var(--ff-display)" }}>Let&apos;s talk about growth.</h2>
          <p>I&apos;m looking for business strategy and growth roles, and I&apos;m also open to product and consulting conversations. If that fits what you&apos;re working on, I&apos;d love to talk.</p>

          <ContactForm />

          <div className="contact-divider">or reach out directly</div>

          <div className="closing-btns">
            <a href={`mailto:${siteConfig.email}`} className="btn-primary"><Mail size={16} /> {siteConfig.email}</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost"><LinkedinIcon size={16} /> LinkedIn Profile</a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="btn-ghost"><Phone size={16} /> {siteConfig.phone}</a>
          </div>
        </div>
      </section>

      {/* CONDENSED */}
      <section className="sec" id="condensed" style={{ background: "var(--cream-2)" }}>
        <div className="wrap">

          <h2 className="h2" style={{ fontFamily: "var(--ff-display)" }}>One-page summary</h2>

          <div className="onepager">
            <div className="onepager-head">
              <div><div className="onepager-name" style={{ fontFamily: "var(--ff-display)" }}>Shubham Goyal</div><div className="onepager-role">Business Strategy &nbsp;&middot;&nbsp; Growth &nbsp;&middot;&nbsp; Pricing &nbsp;&middot;&nbsp; Product</div></div>
              <div className="onepager-contact">{siteConfig.email}<br />{siteConfig.phone}<br />{siteConfig.linkedinHandle}</div>
            </div>
            <p className="onepager-bio">Business strategy and growth leader with 6+ years of experience across a fast-scaling health-tech startup and a global marketing agency. Built the growth function at Truemeds from scratch, adding $13.1M to ARR and cutting CAC by 36%. Now studying for a Full-Time MBA at Imperial Business School and looking for business strategy and growth roles.</p>
            <div className="onepager-stats">
              {[{ n: "$13.1M", l: "Added to ARR" }, { n: "36%", l: "Lower CAC" }, { n: "2x", l: "Checkout Conversion" }, { n: "$3M", l: "Annual Budget" }].map((s) => (<div key={s.l} className="ops"><div className="ops-n" style={{ fontFamily: "var(--ff-display)" }}>{s.n}</div><div className="ops-l">{s.l}</div></div>))}
            </div>
            <div className="onepager-cols">
              <div><h4>Truemeds (Jan 2023 – Aug 2026)</h4><p>Organic Growth Lead, previously Senior Manager. Led an 11-member squad. Pricing experiments grew orders 8% (about $1M a year). 50+ A/B tests doubled checkout conversion. Win-back campaigns cut churn 3–4%. Owned the annual growth operating plan and supported Series A–C investor planning.</p></div>
              <div><h4>Dentsu India (Jan 2020 – Dec 2022)</h4><p>Business Strategy Manager, previously Senior Business Analyst. Owned growth strategy for 11 clients including Amazon Business, P&amp;G and UNICEF UAE. Built a forecast model guiding $4M quarterly budgets. Helped win 6 key clients and grow account revenue 24%.</p></div>
            </div>
            <div className="onepager-footer"><strong>Education:</strong> Full-Time MBA, Imperial Business School (2026–27) &middot; BTech Mechanical Engineering, BML Munjal University &nbsp;&middot;&nbsp;<strong>Awards:</strong> Inkspell mCube Award 2025 &middot; Similarweb Digital 100, #8 in Health (2026) &middot; Imperial Diversity Scholarship &nbsp;&middot;&nbsp;<strong>Skills:</strong> Growth Strategy &middot; Pricing &middot; GTM &middot; Forecasting &middot; A/B Testing &middot; SQL &middot; BigQuery &middot; GA4 &middot; Mixpanel &middot; Product Strategy &middot; Roadmapping</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
          <span>Shubham Goyal Portfolio &nbsp;&middot;&nbsp; December 2026</span>
          <span>&middot;</span>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 4 }}><LinkedinIcon size={12} /> LinkedIn</a>
          <span>&middot;</span>
          <a href={`mailto:${siteConfig.email}`} style={{ display: "flex", alignItems: "center", gap: 4 }}><Mail size={12} /> Email</a>
        </div>
      </footer>
    </>
  );
}
