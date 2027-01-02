/* eslint-disable @next/next/no-img-element */
import ContactForm from "@/components/ContactForm";
import MobileNav from "@/components/MobileNav";
import {
  basePath, siteConfig, navLinks, heroResults, brands, citations,
  clientResults, timeline, recognition, type Brand,
} from "@/data/portfolio";

function Logo({ brand }: { brand: Brand }) {
  return (
    <img
      src={`${basePath}/logos/${brand.file}`}
      alt={brand.name}
      width={brand.width}
      height={brand.height}
      loading="lazy"
    />
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="header">
        <div className="wrap header-inner">
          <a href="#main" className="brand">{siteConfig.name}</a>
          <nav className="nav" aria-label="Main">
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href={siteConfig.cv} download className="nav-cv">Download CV</a>
          </nav>
          <MobileNav />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="wrap">
            <div className="hero-text">
              <h1>
                <span className="sr-only">{siteConfig.name}: </span>
                I turn business strategy into revenue growth.
              </h1>
              <p>
                At Truemeds, I led an 11-member squad, owned the annual growth operating plan and ran the pricing
                experiments. I’m now studying for an MBA at Imperial Business School and looking for business strategy
                and growth roles in London and across Europe.
              </p>
              <div className="actions">
                <a href="#truemeds" className="button">See my work</a>
                <a href={siteConfig.cv} download className="button button-outline">Download CV</a>
              </div>
            </div>
            <div className="stage">
              <div className="portrait">
                <img src={`${basePath}/shubham-goyal.webp`} alt="Shubham Goyal" width={660} height={660} fetchPriority="high" />
              </div>
              <dl className="results">
                {heroResults.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="brands" className="band sun">
          <div className="wrap">
            <div className="heading">
              <h2>Companies I’ve worked with</h2>
              <p>
                Across health-tech, e-commerce, fintech, enterprise, consumer goods, fashion, ed-tech and non-profit, in
                India, the US, Canada and the UAE.
              </p>
            </div>
            <ul className="logos">
              {brands.map((b) => <li key={b.name}><Logo brand={b} /></li>)}
            </ul>
          </div>
        </section>

        <section id="truemeds" className="wrap section">
          <div className="heading">
            <h2>Six decisions at Truemeds, and what they changed</h2>
            <p>
              Truemeds is an e-pharmacy, backed by Sequoia, Accel and Westbridge, that makes long-term medicines more
              affordable in India. I set up its growth function in January 2023 and led it until August 2026, working
              directly with the CMO and CTO. I also owned the annual growth operating plan and supported Series A–C
              investor planning.
            </p>
          </div>

          <div className="cases">
            <article className="case wide saffron">
              <div>
                <h3>Growing orders with small price cuts</h3>
                <p>
                  Could sharper prices on generic medicines win orders without giving up margin? I ran pricing
                  experiments that undercut competitors by a little and protected margin.
                </p>
                <p>That brought about 6,400 more orders a month, worth about $1M in annual revenue.</p>
              </div>
              <dl className="price-chart">
                <div><dt>Prices</dt><dd><span className="bar down" />2–3% lower</dd></div>
                <div><dt>Orders</dt><dd><span className="bar up" /><strong>8% higher</strong></dd></div>
              </dl>
            </article>

            <article className="case narrow blue">
              <div>
                <h3>Getting more from existing traffic</h3>
                <p>I redesigned checkout through more than 50 A/B tests, and conversion doubled.</p>
              </div>
              <dl className="columns">
                <div><dt>Before</dt><dd style={{ blockSize: "50%" }}>0.7%</dd></div>
                <div><dt>After</dt><dd style={{ blockSize: "100%" }}>1.4%</dd></div>
              </dl>
            </article>

            <article className="case narrow sky">
              <div>
                <h3>Testing brand spend before scaling it</h3>
                <p>
                  Does brand activity create demand we can measure? I led a pilot in six cities, each compared with
                  statistically matched control cities.
                </p>
              </div>
              <div>
                <div className="cities" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <span key={i} />)}</div>
                <p className="figure"><strong>564K</strong> added sessions, and about 21,800 app installs</p>
              </div>
            </article>

            <article className="case wide ink">
              <div>
                <h3>Scaling content without adding engineering load</h3>
                <p>
                  I built a content management system and an AI-based content engine covering 250,000 pages, so the
                  business could publish without leaning on engineers.
                </p>
              </div>
              <dl className="publish">
                <div><dt>Publishing a page before</dt><dd><span className="bar long" />45 minutes</dd></div>
                <div><dt>And after</dt><dd><span className="bar dot" /><strong>One click</strong></dd></div>
              </dl>
            </article>

            <article className="case half sun">
              <div>
                <h3>Improving margin through customer education</h3>
                <p>“Know Your Medicine” explainer videos helped customers choose generic substitutes.</p>
              </div>
              <dl className="points">
                <div><dt>Substitution rate</dt><dd><span className="bar" style={{ inlineSize: "calc((100% - 130px) * 1)" }} />+12.8 points</dd></div>
                <div><dt>Margin</dt><dd><span className="bar" style={{ inlineSize: "calc((100% - 130px) * 0.672)" }} />+8.6 points</dd></div>
              </dl>
            </article>

            <article className="case half sky">
              <div>
                <h3>Winning back lapsed customers</h3>
                <p>I used churn tracking to trigger WhatsApp campaigns for customers who had stopped ordering.</p>
              </div>
              <p className="figure"><strong>3–4%</strong> lower churn</p>
            </article>
          </div>
        </section>

        <section className="wrap organic">
          <div>
            <h2>Organic traffic grew 27 times</h2>
            <p>
              Alongside those decisions, a rebuilt website architecture lifted search visibility 10x, and a Reddit and
              Quora programme moved brand sentiment from mostly negative to mostly positive.
            </p>
            <div className="circles" role="img" aria-label="Monthly organic sessions grew from 0.4 million to 10.9 million">
              <div className="circle-small"><span /><b>0.4M</b></div>
              <div className="circle-big"><b>10.9M</b><small>sessions a month</small></div>
            </div>
          </div>
          <div>
            <h3>Cited by AI search, too</h3>
            <p>Truemeds citations by AI search engine, from one Ahrefs snapshot.</p>
            <dl className="citations">
              {citations.map((c) => (
                <div key={c.engine}>
                  <dt>{c.engine}</dt>
                  <dd><span className="bar" style={{ inlineSize: `calc((100% - 64px) * ${(c.value / 69.1).toFixed(3)})` }} />{c.value}K</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="dentsu" className="band sky">
          <div className="wrap">
            <div className="heading">
              <h2>Growth strategy for 11 clients at Dentsu India</h2>
              <p>
                I joined as an analyst and was managing clients within two years. I built a traffic forecast model that
                informed $4M in quarterly client budgets, and set up a Centre of Excellence for 28 analysts that cut
                delivery delays by 72%.
              </p>
            </div>
            <ul className="client-results">
              {clientResults.map((r) => {
                const brand = brands.find((b) => b.name === r.client);
                return (
                  <li key={r.client}>
                    {brand && <Logo brand={brand} />}
                    <p><strong>{r.value}</strong> {r.label}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="experience" className="wrap section">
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

        <section className="band saffron">
          <div className="wrap">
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

        <section id="contact" className="band blue">
          <div className="wrap contact">
            <div>
              <h2>Hiring for strategy or growth?</h2>
              <p>I’m also open to product and consulting conversations. Email me, or use the form.</p>
              <ul className="contact-links">
                <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
                <li><a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></li>
                <li><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a></li>
              </ul>
            </div>
            <div className="form-card"><ContactForm /></div>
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
