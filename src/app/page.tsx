/* eslint-disable @next/next/no-img-element */
import ContactForm from "@/components/ContactForm";
import MobileNav from "@/components/MobileNav";
import {
  basePath, siteConfig, navLinks, heroResults, leadCases, briefCases,
  clientResults, timeline, clients, recognition,
} from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="header">
        <div className="wrap header-inner">
          <a href="#main" className="brand">{siteConfig.name}</a>
          <nav className="nav" aria-label="Main">
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href={siteConfig.cv} download>Download CV</a>
          </nav>
          <MobileNav />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="wrap hero">
          <img
            className="hero-photo"
            src={`${basePath}/photo.webp`}
            alt="Shubham Goyal"
            width={640}
            height={640}
            fetchPriority="high"
          />
          <div className="hero-text">
            <h1>
              <span className="hero-name">{siteConfig.name}</span>{" "}
              <span className="hero-pitch">I build growth functions from scratch and tie them to revenue.</span>
            </h1>
            <p>
              At the health-tech company Truemeds, I led an 11-member squad with a $3M annual budget. I’m now
              studying for an MBA at Imperial Business School and looking for business strategy and growth
              roles in London and across Europe.
            </p>
            <div className="actions">
              <a href="#truemeds" className="button">See my work</a>
              <a href={siteConfig.cv} download className="button button-quiet">Download CV</a>
            </div>
          </div>
          <dl className="results">
            {heroResults.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="truemeds" className="band">
          <div className="wrap">
            <div className="intro">
              <h2>Six decisions at Truemeds, and what they changed</h2>
              <div className="intro-text">
                <p>
                  Truemeds is an e-pharmacy, backed by Sequoia, Accel and Westbridge, that makes long-term
                  medicines more affordable in India. I joined in January 2023 to set up the growth function,
                  and led it until August 2026. Over that time, organic growth added $13.1M to ARR and company
                  customer acquisition cost fell 36%.
                </p>
                <p>
                  I worked directly with the CMO and CTO, owned the annual growth operating plan, and supported
                  the CEO and CMO on Series A–C investor planning.
                </p>
              </div>
            </div>

            {leadCases.map((c) => (
              <article key={c.title} className="case">
                <div>
                  <h3>{c.title}</h3>
                  <p className="figure"><strong>{c.value}</strong> {c.label}</p>
                </div>
                <div>
                  <dl className="case-steps">
                    <div><dt>Question</dt><dd>{c.question}</dd></div>
                    <div><dt>Decision</dt><dd>{c.decision}</dd></div>
                    <div><dt>Result</dt><dd>{c.result}</dd></div>
                  </dl>
                  {c.comparison && (
                    <dl className="bars">
                      {c.comparison.map((b) => (
                        <div key={b.label}>
                          <dt>{b.label}</dt>
                          <dd><span className="bar" style={{ inlineSize: `calc((100% - 56px) * ${b.share / 100})` }} />{b.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </article>
            ))}

            <div className="briefs">
              {briefCases.map((c) => (
                <article key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                </article>
              ))}
            </div>

            <div className="aside">
              <h3>Organic growth alongside</h3>
              <p>
                Monthly organic sessions grew from 0.4M to 10.9M, and a rebuilt website architecture lifted search
                visibility 10x. In one Ahrefs snapshot, Truemeds was cited more than 190,000 times across Google AI
                Overviews, ChatGPT, Perplexity, Gemini and Copilot. A community programme on Reddit and Quora moved
                brand sentiment from mostly negative to mostly positive.
              </p>
            </div>
          </div>
        </section>

        <section id="dentsu" className="wrap section split">
          <div>
            <h2>Growth strategy for 11 clients at Dentsu India</h2>
            <p>
              I joined as an analyst and, within two years, was managing growth strategy for clients including
              Amazon Business, P&amp;G and UNICEF UAE.
            </p>
            <p>
              I built a traffic forecast model, with a mean absolute error below 15%, that informed $4M in quarterly
              client budgets. I also set up a Centre of Excellence for 28 analysts. Delivery delays fell 72% and NPS
              rose 12 points.
            </p>
          </div>
          <div>
            <h3>Client results</h3>
            <dl className="client-results">
              {clientResults.map((r) => (
                <div key={r.client}>
                  <dt>{r.client}</dt>
                  <dd><strong>{r.value}</strong> {r.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="wrap section ruled">
          <h2>Experience and education</h2>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.date}>
                <p className="timeline-date">{t.date}</p>
                <div>
                  <h3>{t.title}</h3>
                  <p className="timeline-company">{t.company}</p>
                </div>
                <p>{t.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="brands" className="wrap section ruled split">
          <div>
            <h2>Clients</h2>
            <ul className="clients">
              {clients.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div>
            <h2>Recognition</h2>
            <ul className="recognition">
              {recognition.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                  <a href={r.link} target="_blank" rel="noopener noreferrer">{r.linkLabel} on LinkedIn</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="band">
          <div className="wrap split">
            <div>
              <h2>Hiring for strategy or growth?</h2>
              <p>I’m also open to product and consulting conversations. Email me, or use the form.</p>
              <ul className="contact-links">
                <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
                <li><a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></li>
                <li><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a></li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <p>{siteConfig.name}, January 2027</p>
        <a href={siteConfig.cv} download>Download CV</a>
      </footer>
    </>
  );
}
