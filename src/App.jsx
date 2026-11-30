// TheWebWiz — landing page app
import React, { useState, useEffect, useRef } from "react";

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/ {
  accent: "#FF5B2E",
  mode: "dark",
  density: "regular",
  displayFont: "Instrument Serif",
}; /*EDITMODE-END*/

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const SERVICES = [
  {
    num: "01",
    glyph: "code",
    title: "Custom high-speed websites & web apps",
    desc: "React and Next.js builds engineered to turn local traffic into calls, bookings, and sales. Hand-coded, no templates, no WordPress bloat.",
  },
  {
    num: "02",
    glyph: "chat",
    title: "24/7 AI receptionist & lead qualification",
    desc: "Custom chat and SMS booking assistants trained on your services, synced to your calendar and CRM. They answer questions, qualify leads, and book appointments while you're closed.",
  },
  {
    num: "03",
    glyph: "cart",
    title: "Custom e-commerce storefronts",
    desc: "Fast, conversion-focused Shopify builds with custom themes and a store your team can actually run.",
  },
];

// Recent client launches — fill these in as each build goes live.
// image:  path to a screenshot in /public (e.g. "/launches/client-a.png"), or "" for the placeholder
// url:    live site link, or "" to show the launch window instead
// scores: Lighthouse mobile scores { perf, a11y, bp, seo }, or null to show dashes
const CLIENT_LAUNCHES = [
  {
    client: "Client launch 01",
    sector: "Industry · City, ST",
    service: "Growth + AI Agent",
    desc: "Full case study, live link, and Lighthouse report publish here at launch.",
    launch: "Q1 2027",
    url: "",
    image: "",
    scores: null,
  },
  {
    client: "Client launch 02",
    sector: "Industry · City, ST",
    service: "Starter Site",
    desc: "Full case study, live link, and Lighthouse report publish here at launch.",
    launch: "Q1 2027",
    url: "",
    image: "",
    scores: null,
  },
];

const TRIO = [
  {
    num: "01",
    title: "Mobile-first, always",
    desc: "Every site we ship is engineered for thumbs first, then scaled up — because that's where 70% of your visitors are.",
  },
  {
    num: "02",
    title: "Built from scratch",
    desc: "No WordPress, no Wix, no templates. Clean, modern code that stays fast and is easy to update.",
  },
  {
    num: "03",
    title: "Sub-second loads",
    desc: "Every site we ship is tuned to score 99–100 on Lighthouse before launch. Speed is a feature.",
  },
];

const SLA = "Same-business-day response (Mon–Fri) & 24/7 automated uptime monitoring.";

const TESTIMONIALS = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    name: "Avery L.",
    co: "Northwind Goods Co.",
    loc: "Portland, OR",
  },
  {
    quote:
      "Phasellus auctor lectus a justo dignissim, eget pretium urna gravida. Pellentesque habitant morbi tristique senectus et netus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    name: "Jordan M.",
    co: "Cascade Field Supply",
    loc: "Boulder, CO",
  },
  {
    quote:
      "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Donec sollicitudin molestie malesuada. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Praesent sapien massa.",
    name: "Sasha T.",
    co: "Mariner & Bell Studio",
    loc: "Halifax, NS",
  },
];

const FAQ = [
  {
    q: "Why not WordPress?",
    a: "WordPress sites carry 200+ database queries, dozens of plugins, and load 3–5MB on first paint. Our sites are a fraction of that. Result: faster loads, better SEO, fewer security holes, and no monthly plugin updates that break things.",
  },
  {
    q: "How long does a project take?",
    a: "A standard 5-page small business site ships in 2–3 weeks from kickoff. Custom builds and e-commerce projects run 4–8 weeks depending on scope. We give you a fixed timeline at signing and we hit it.",
  },
  {
    q: "Do you handle hosting?",
    a: "Yes. Managed cloud hosting is included in every retainer, along with SSL, security monitoring, and 24/7 automated uptime monitoring. Prefer to self-host? We'll hand you a deploy-ready repo.",
  },
  {
    q: "What about edits after launch?",
    a: "The Starter retainer includes up to 2 hours a month of content and design updates. Growth + AI Agent clients get priority updates. Send changes by email or text and we respond the same business day (Mon–Fri). Bigger work beyond that is quoted up front.",
  },
  {
    q: "Can I see real performance scores?",
    a: "Every site we build is tuned for a 99–100 Lighthouse score across Performance, Accessibility, Best Practices, and SEO before launch. We'll show you the live PageSpeed report for your own site before we hand it off.",
  },
  {
    q: "Do you take equity or revenue share?",
    a: "No. Every engagement is a one-time setup fee plus a monthly retainer. Clean terms let us focus on shipping the best site we know how.",
  },
  {
    q: "What can AI actually do for my business?",
    a: "An AI receptionist trained on your services answers questions by chat or SMS, qualifies leads, and books appointments straight into your calendar and CRM, even when you're closed. A lead that would have waited until morning gets a reply in seconds. We tune its prompts every month based on real conversations, and we'll tell you honestly whether it's worth it for your business before we build anything.",
  },
];

// ── small components ───────────────────────────────────────────

function Reveal({ children, delay = 0, as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [delay]);
  return (
    <Tag ref={ref} className={`reveal${shown ? " in" : ""}`} {...rest}>
      {children}
    </Tag>
  );
}

// Scores are rendered at their final values — no count-up from 0, so a
// paused, throttled, or screenshotted page can never show a half-way number.
function GaugeRing({ value, size = 64 }) {
  const r = 26,
    c = 2 * Math.PI * r;
  return (
    <div
      className="gauge-ring"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${value} out of 100`}
    >
      <svg width={size} height={size} viewBox="0 0 64 64">
        <circle
          cx="32"
          cy="32"
          r={r}
          stroke="var(--line)"
          strokeWidth="3"
          fill="none"
        />
        <circle
          cx="32"
          cy="32"
          r={r}
          stroke="var(--accent)"
          strokeWidth="3"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          strokeLinecap="round"
        />
      </svg>
      <div className="num">{value}</div>
    </div>
  );
}

function Glyph({ kind }) {
  // Tiny, geometric, never illustrative.
  const stroke = "currentColor",
    sw = 1.4;
  const ic = {
    code: (
      <>
        <path d="M9 8L4 12L9 16" />
        <path d="M15 8L20 12L15 16" />
      </>
    ),
    cms: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="0.5" />
        <path d="M4 9h16" />
        <circle cx="6.5" cy="7" r="0.6" fill={stroke} />
      </>
    ),
    cart: (
      <>
        <path d="M3 5h2l2 11h11l2-8H7" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="17" cy="20" r="1" />
      </>
    ),
    seo: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M16 16l5 5" />
      </>
    ),
    ads: (
      <>
        <path d="M5 14V10l10-5v14L5 14z" />
        <path d="M5 10h-1a2 2 0 000 4h1" />
      </>
    ),
    brand: (
      <>
        <circle cx="9" cy="9" r="4" />
        <circle cx="15" cy="15" r="4" />
      </>
    ),
    wrench: (
      <>
        <path d="M14.5 4a4 4 0 015 5l-9 9-5 1 1-5 8-10z" />
      </>
    ),
    gauge: (
      <>
        <path d="M4 16a8 8 0 1116 0" />
        <path d="M12 16l4-4" />
      </>
    ),
    chat: (
      <>
        <path d="M4 5h16v11H9l-5 4V5z" />
        <path d="M8 10h8" />
        <path d="M8 13h5" />
      </>
    ),
    flow: (
      <>
        <rect x="3" y="4" width="6" height="5" />
        <rect x="15" y="15" width="6" height="5" />
        <path d="M6 9v4a2 2 0 002 2h7" />
        <path d="M13 13l2 2-2 2" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      width="22"
      height="22"
    >
      {ic[kind]}
    </svg>
  );
}

// ── sections ───────────────────────────────────────────────────

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#" className="brand">
          <span className="brand-mark">/</span>
          <span>the web wiz</span>
        </a>
        <div className="nav-links">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </div>
        <a
          href="https://calendly.com/terrencewhaley"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          <span className="dot" />
          Start a project
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-meta mono">
        <span>
          <b>EST.</b> &nbsp;Independent studio · Los Angeles, CA
        </span>
        <span>
          <b>CLIENTS</b> &nbsp;US & Canada
        </span>
        <span style={{ color: "var(--accent)" }}>● Booking Q1 2027</span>
      </div>
      <Reveal as="h1" className="display">
        Websites and AI
        <br />
        <em>
          that work as hard
          <br />
          as you do.
        </em>
      </Reveal>
      <div className="hero-sub">
        <p>
          The Web Wiz is a Los Angeles studio building websites, online stores,
          and AI tools for small businesses in the US and Canada. Fast sites
          that rank and convert, plus chatbots and automations that handle the
          busywork.
        </p>
        <div className="hero-actions">
          <a
            href="https://calendly.com/terrencewhaley"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Start a project <span className="btn-arrow">→</span>
          </a>
          <a href="#services" className="btn-ghost">
            See what we do
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Custom design",
    "Sub-second loads",
    "AI receptionists",
    "Lead qualification",
    "Shopify storefronts",
    "Built in the USA",
    "React & Next.js",
    "Mobile-first",
  ];
  const all = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {all.map((t, i) => (
          <span key={i}>
            {t} <span className="dot">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function WhatWeDo() {
  return (
    <section className="section" id="approach">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[01]</span> Approach
        </div>
        <div>
          <h2 className="section-title">
            A studio for businesses tired of <em>waiting on websites.</em>
          </h2>
          <p className="section-lede">
            Most agencies give you WordPress, a calendar full of meetings, and a
            final invoice that doesn't match the proposal. We're built
            differently — small team, flat rates, fast turnarounds, code we'd be
            proud to show another developer.
          </p>
        </div>
      </div>
      <div className="trio">
        {TRIO.map((t) => (
          <Reveal key={t.num}>
            <div>
              <div className="trio-num">{t.num} —</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[02]</span> Services
        </div>
        <div>
          <h2 className="section-title">
            Three things, <em>done properly.</em>
          </h2>
          <p className="section-lede">
            No ad management, no logo packages, no filler. A short list of
            services means every build gets real engineering time.
          </p>
        </div>
      </div>
      <div className="svc-grid">
        {SERVICES.map((s) => (
          <div key={s.num} className="svc-cell">
            <div>
              <div className="svc-glyph">
                <Glyph kind={s.glyph} />
              </div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
            <div className="mono">{s.num}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Offer() {
  return (
    <section className="section" id="about">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[03]</span> The offer
        </div>
        <div>
          <h2 className="section-title">
            Sites from <em>$1,500 setup,</em> $195/mo.
          </h2>
          <p className="section-lede">
            A one-time setup fee covers design and engineering. A monthly
            retainer keeps your site hosted, secured, monitored, and updated.
            We take on a small number of clients at a time, so every build gets
            hands-on engineering instead of an account manager.
          </p>
        </div>
      </div>
      <div className="offer">
        {/* Hidden until we have a real founder photo to use
        <div className="portrait">
          <div className="portrait-card">
            <b>Studio Lead</b>
            <span>the web wiz</span>
          </div>
        </div>
        */}
        <div>
          <div className="offer-features">
            <div>
              <h5>Static-first</h5>
              <p>
                Every page is pre-rendered HTML. No databases to hack, no
                plugins to update, nothing to break in the middle of the night.
              </p>
            </div>
            <div>
              <h5>99–100 Lighthouse</h5>
              <p>
                We engineer for top Lighthouse scores from the first commit.
                Fast loads compound into more traffic and more conversions.
              </p>
            </div>
            <div>
              <h5>Money-back guarantee</h5>
              <p>
                If we can't ship a design you love within the first 30 days, you
                get a full refund and walk away with no contract.
              </p>
            </div>
            <div>
              <h5>Custom designed</h5>
              <p>
                No themes. No template marketplaces. Every site is designed
                in-house from a brief, and the code is yours to keep.
              </p>
            </div>
            <div>
              <h5>Real human support</h5>
              <p>
                You text the engineer who built your site. No ticket portal, no
                offshore call center. {SLA}
              </p>
            </div>
            <div>
              <h5>Technical SEO built in</h5>
              <p>
                Clean markup, structured data, and Core Web Vitals baked into
                every build. That's the foundation search engines reward, with
                no snake oil.
              </p>
            </div>
          </div>
          <div className="offer-cta">
            <a href="#contact" className="btn-primary">
              Schedule a call <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const SCORE_LABELS = [
  ["perf", "Perf"],
  ["a11y", "A11y"],
  ["bp", "Best"],
  ["seo", "SEO"],
];

function Launches() {
  return (
    <section className="section" id="work">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[04]</span> Recent work
        </div>
        <div>
          <h2 className="section-title">
            Recent client <em>launches.</em>
          </h2>
          <p className="section-lede">
            Real builds for real businesses, each shipped with its live
            Lighthouse report. Nothing staged, nothing mocked up.
          </p>
        </div>
      </div>
      <div className="portfolio-grid launch-grid">
        {CLIENT_LAUNCHES.map((p, i) => (
          <div key={i} className="case">
            <div className="case-frame">
              <div className="browser-bar">
                <span />
                <span />
                <span />
              </div>
              {p.image ? (
                <img
                  className="case-img"
                  src={p.image}
                  alt={`${p.client} website`}
                  loading="lazy"
                />
              ) : (
                <div className="case-thumb">
                  <span className="case-pending mono">
                    Screenshot at launch
                  </span>
                </div>
              )}
            </div>
            <div className="case-meta">
              <span className="mono">
                [ {String(i + 1).padStart(2, "0")} / {p.service} ]
              </span>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  Visit live site ↗
                </a>
              ) : (
                <span className="mono case-soon">Launching {p.launch}</span>
              )}
            </div>
            <h4>{p.client}</h4>
            <p>{p.desc}</p>
            <div className="launch-scores">
              {SCORE_LABELS.map(([k, l]) => (
                <div key={k}>
                  <b>{p.scores ? p.scores[k] : "—"}</b>
                  <span className="mono">{l}</span>
                </div>
              ))}
            </div>
            <div className="mono" style={{ color: "var(--ink-3)" }}>
              {p.sector}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Performance() {
  const [tab, setTab] = useState("mobile");
  const scores =
    tab === "mobile"
      ? { perf: 99, a11y: 100, bp: 100, seo: 100 }
      : { perf: 100, a11y: 100, bp: 100, seo: 100 };
  const metrics =
    tab === "mobile"
      ? [
          ["First Contentful Paint", "0.4s"],
          ["Largest Contentful Paint", "0.9s"],
          ["Total Blocking Time", "0ms"],
          ["Cumulative Layout Shift", "0.001"],
          ["Speed Index", "0.7s"],
        ]
      : [
          ["First Contentful Paint", "0.2s"],
          ["Largest Contentful Paint", "0.5s"],
          ["Total Blocking Time", "0ms"],
          ["Cumulative Layout Shift", "0.000"],
          ["Speed Index", "0.4s"],
        ];
  return (
    <section className="section" id="performance">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[05]</span> Performance
        </div>
        <div>
          <h2 className="section-title">
            Numbers <em>we ship by.</em>
          </h2>
          <p className="section-lede">
            If your site takes more than 3 seconds to load, half your visitors
            are gone before they see it. Ours load in under one. Every time.
          </p>
        </div>
      </div>
      <div className="perf">
        <div>
          <div className="perf-stats">
            <div className="stat">
              <div className="stat-num">
                100<span className="unit">%</span>
              </div>
              <div className="stat-label mono">Satisfaction guaranteed</div>
            </div>
            <div className="stat">
              <div className="stat-num">99–100</div>
              <div className="stat-label mono">PageSpeed scores</div>
            </div>
          </div>
          <p
            style={{
              marginTop: 32,
              color: "var(--ink-2)",
              fontSize: 16,
              lineHeight: 1.55,
              maxWidth: "52ch",
            }}
          >
            Every site is built and tuned for Google's Core Web Vitals. The
            result is a site that ranks higher, converts better, and gives your
            visitors zero reasons to bounce.
          </p>
          <div style={{ marginTop: 24 }}>
            <a href="#contact" className="btn-primary">
              Get an audit <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>
        <div className="perf-card">
          <div className="perf-card-head">
            <div className="mono">PageSpeed Insights</div>
            <div className="perf-tabs">
              <button
                className={tab === "mobile" ? "on" : ""}
                onClick={() => setTab("mobile")}
              >
                Mobile
              </button>
              <button
                className={tab === "desktop" ? "on" : ""}
                onClick={() => setTab("desktop")}
              >
                Desktop
              </button>
            </div>
          </div>
          <div className="gauges" key={tab}>
            <div className="gauge">
              <GaugeRing value={scores.perf} />
              <div className="gauge-label">Perf</div>
            </div>
            <div className="gauge">
              <GaugeRing value={scores.a11y} />
              <div className="gauge-label">A11y</div>
            </div>
            <div className="gauge">
              <GaugeRing value={scores.bp} />
              <div className="gauge-label">Best</div>
            </div>
            <div className="gauge">
              <GaugeRing value={scores.seo} />
              <div className="gauge-label">SEO</div>
            </div>
          </div>
          <div className="perf-rows">
            {metrics.map(([l, v]) => (
              <div key={l} className="perf-row">
                <span className="lbl">{l}</span>
                <span className="val">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const TIERS = [
  {
    name: "Starter Site",
    sub: "Custom 3–5 page website",
    amt: "$1,500",
    per: "setup",
    recur: "+ $195/mo",
    feat: [
      "Custom 3–5 page site, hand-coded",
      "Managed cloud hosting & SSL",
      "Security & 24/7 uptime monitoring",
      "Up to 2 hrs/mo of content & design updates",
      "Same-business-day response (Mon–Fri)",
    ],
    off: ["AI lead-capture agent"],
    cta: "Choose Starter",
  },
  {
    name: "Growth + AI Agent",
    sub: "Website + 24/7 AI receptionist",
    amt: "$2,800",
    per: "setup",
    recur: "+ $450/mo",
    feat: [
      "Full custom website",
      "Custom AI chat & SMS lead-capture agent",
      "Appointment booking, synced to your calendar & CRM",
      "Monthly prompt tuning",
      "Priority updates",
      "Everything in Starter's retainer",
    ],
    off: [],
    featured: true,
    cta: "Choose Growth",
  },
  {
    name: "Custom Web App / E-Commerce",
    sub: "Scoped per project",
    amt: "$4,500+",
    per: "starting",
    recur: "Retainer scoped per project",
    feat: [
      "Tailored React / Node web applications",
      "Custom workflows & integrations",
      "Conversion-focused Shopify builds",
      "Fixed quote & timeline before we start",
    ],
    off: [],
    cta: "Scope a project",
  },
];

function Pricing() {
  const tiers = TIERS;
  return (
    <section className="section" id="pricing">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[06]</span> Pricing
        </div>
        <div>
          <h2 className="section-title">
            Setup once, <em>supported monthly.</em>
          </h2>
          <p className="section-lede">
            A one-time setup fee for the build, then a monthly retainer for
            hosting, monitoring, and hands-on updates. No surprise invoices.
            {" "}{SLA}
          </p>
        </div>
      </div>
      <div className="pricing-grid">
        {tiers.map((t) => (
          <div key={t.name} className={`tier${t.featured ? " featured" : ""}`}>
            <h3>{t.name}</h3>
            <div className="tier-sub">{t.sub}</div>
            <div className="tier-price">
              <span className="amt">{t.amt}</span>
              <span className="per">{t.per}</span>
            </div>
            <div className="tier-recur">{t.recur}</div>
            <ul className="tier-feats">
              {t.feat.map((f) => (
                <li key={f}>{f}</li>
              ))}
              {t.off.map((f) => (
                <li key={f} className="off">
                  {f}
                </li>
              ))}
            </ul>
            <div className="tier-cta">
              <a
                href="#contact"
                className={t.featured ? "btn-primary" : "btn-ghost"}
              >
                {t.cta} <span className="btn-arrow">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Quotes() {
  return (
    <section className="section" id="testimonials">
      <div className="section-head">
        <div className="section-eyebrow">
          <span className="num">[07]</span> Kind words
        </div>
        <div>
          <h2 className="section-title">
            Trusted by businesses <em>across the country.</em>
          </h2>
          <p className="section-lede">
            Small business owners across the US and Canada who got the website
            they'd been waiting for. When you work with TheWebWiz, you're
            working with a partner — not an agency.
          </p>
        </div>
      </div>
      <div className="quotes">
        {TESTIMONIALS.map((t) => (
          <Reveal key={t.name}>
            <div className="quote">
              <div className="quote-mark">"</div>
              <p>{t.quote}</p>
              <div className="quote-cite">
                <div>
                  <b>{t.name}</b>
                  <span
                    style={{
                      display: "block",
                      fontFamily: "var(--mono)",
                      fontSize: 10.5,
                      color: "var(--ink-3)",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      marginTop: 2,
                    }}
                  >
                    {t.co}
                  </span>
                </div>
                <span>{t.loc}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="faq">
        <div>
          <div className="section-eyebrow" style={{ marginBottom: 24 }}>
            <span className="num">[07]</span> FAQ
          </div>
          <h2 className="section-title">
            Common <em>questions.</em>
          </h2>
          <p className="section-lede">
            If yours isn't here, just ask. We respond the same business day
            (Mon–Fri).
          </p>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <div
              key={i}
              className={`faq-item${open === i ? " open" : ""}`}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <div className="faq-q">
                <h4>{f.q}</h4>
                <div className="faq-toggle">{open === i ? "−" : "+"}</div>
              </div>
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [vals, setVals] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    msg: "",
  });
  const [errs, setErrs] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const set = (k, v) => setVals({ ...vals, [k]: v });
  const submit = async (e) => {
    e.preventDefault();
    const ne = {};
    if (!vals.name.trim()) ne.name = "required";
    if (!/^\S+@\S+\.\S+$/.test(vals.email)) ne.email = "valid email required";
    if (!vals.msg.trim() || vals.msg.length < 10)
      ne.msg = "tell us a bit more (10+ chars)";
    setErrs(ne);
    if (Object.keys(ne).length > 0) return;
    setSending(true);
    try {
      const res = await fetch("https://formspree.io/f/xppwgndj", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(vals),
      });
      if (!res.ok) throw new Error("submit failed");
      setSent(true);
    } catch {
      setErrs({
        form: "Something went wrong — email us directly at hello@thewebwiz.us.",
      });
    } finally {
      setSending(false);
    }
  };
  if (sent) {
    return (
      <section className="contact" id="contact">
        <div className="contact-cta">
          <h2>
            Got it. <em>Talk soon.</em>
          </h2>
          <p>
            Your message is in. Expect a reply the same business day
            (Mon–Fri).
          </p>
        </div>
        <div className="form-success">
          <b>SENT —</b> Thanks {vals.name}. We'll be in touch at {vals.email}.
        </div>
      </section>
    );
  }
  return (
    <section className="contact" id="contact">
      <div className="contact-cta">
        <h2>
          Let's build <em>something fast.</em>
        </h2>
        <p>
          Tell us about the project. We'll come back with a fixed quote, a
          timeline, and a date we can ship, usually within one business day.
        </p>
        <div className="contact-meta">
          <div className="item">
            <span className="mono">Email</span>
            <b>hello@thewebwiz.us</b>
          </div>
          <div className="item">
            <span className="mono">Phone</span>
            <b>+1 (719) 213-5621</b>
          </div>
          <div className="item">
            <span className="mono">Hours</span>
            <b>Mon–Fri · 9–6 PT · Los Angeles</b>
          </div>
          <div className="item">
            <span className="mono">Booking</span>
            <b>Q1 2027 · 2 slots open</b>
          </div>
        </div>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <div className={`field${errs.name ? " error" : ""}`}>
          <label>Name</label>
          <input
            value={vals.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Jane Smith"
          />
          {errs.name && <span className="field-err">— {errs.name}</span>}
        </div>
        <div className={`field${errs.email ? " error" : ""}`}>
          <label>Email</label>
          <input
            type="email"
            value={vals.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="jane@company.com"
          />
          {errs.email && <span className="field-err">— {errs.email}</span>}
        </div>
        <div className="field row2">
          <div>
            <label>Company</label>
            <input
              value={vals.company}
              onChange={(e) => set("company", e.target.value)}
              placeholder="Optional"
            />
          </div>
          <div>
            <label>Budget</label>
            <select
              value={vals.budget}
              onChange={(e) => set("budget", e.target.value)}
            >
              <option value="">Select range</option>
              <option>Starter Site ($1,500 + $195/mo)</option>
              <option>Growth + AI Agent ($2,800 + $450/mo)</option>
              <option>Custom web app / e-commerce ($4,500+)</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </div>
        <div className={`field${errs.msg ? " error" : ""}`}>
          <label>Project</label>
          <textarea
            value={vals.msg}
            onChange={(e) => set("msg", e.target.value)}
            placeholder="A few sentences about what you're building, your timeline, and anything we should know."
          ></textarea>
          {errs.msg && <span className="field-err">— {errs.msg}</span>}
        </div>
        {errs.form && (
          <div className="field error">
            <span className="field-err">— {errs.form}</span>
          </div>
        )}
        <div className="form-foot">
          <span className="mono" style={{ color: "var(--ink-3)" }}>
            Same-business-day response (Mon–Fri).
          </span>
          <button
            type="submit"
            className="btn-primary"
            style={{ border: 0 }}
            disabled={sending}
          >
            {sending ? "Sending…" : "Send inquiry"}{" "}
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <>
      <footer>
        <div className="col-brand">
          <a href="#" className="brand">
            <span className="brand-mark">/</span>
            <span>the web wiz</span>
          </a>
          <p>
            An independent studio in Los Angeles building websites and AI tools
            for small businesses across the US and Canada.
          </p>
        </div>
        <div>
          <h6>Studio</h6>
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#approach">Approach</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <h6>Services</h6>
          <ul>
            <li>
              <a href="#services">Websites &amp; web apps</a>
            </li>
            <li>
              <a href="#services">AI receptionists</a>
            </li>
            <li>
              <a href="#services">E-commerce storefronts</a>
            </li>
          </ul>
        </div>
        <div>
          <h6>Contact</h6>
          <ul>
            <li>
              <a href="mailto:hello@thewebwiz.us">hello@thewebwiz.us</a>
            </li>
            <li>
              <a href="tel:+17192135621">+1 (719) 213-5621</a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/terrence-whaley"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </div>
      </footer>
      <div className="foot-bottom">
        <span>© 2026 The Web Wiz Studio</span>
        <a href="/privacy.html">Privacy Policy</a>
        <span>Built in Los Angeles, CA</span>
      </div>
    </>
  );
}

// ── app root ───────────────────────────────────────────────────

function App() {
  const [t] = useState(TWEAK_DEFAULTS);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = t.mode;
    root.dataset.density = t.density;
    root.style.setProperty("--accent", t.accent);
    // pick a contrasting ink-on-accent color
    const hex = t.accent.replace("#", "");
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16),
        g = parseInt(hex.slice(2, 4), 16),
        b = parseInt(hex.slice(4, 6), 16);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      root.style.setProperty(
        "--accent-ink",
        lum > 0.55 ? "#1a1208" : "#fff8f1",
      );
    }
    const fam = `"${t.displayFont}", ui-serif, Georgia, serif`;
    root.style.setProperty("--display", fam);
    if (t.displayFont === "Geist") {
      root.style.setProperty(
        "--display",
        `"Geist", ui-sans-serif, system-ui, sans-serif`,
      );
    }
  }, [t]);

  // dynamically load alternate display fonts if needed
  useEffect(() => {
    const fonts = ["Fraunces", "DM Serif Display"];
    fonts.forEach((f) => {
      const id = "fnt-" + f.replace(/\s+/g, "-");
      if (document.getElementById(id)) return;
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = `https://fonts.googleapis.com/css2?family=${f.replace(/\s+/g, "+")}:ital@0;1&display=swap`;
      document.head.appendChild(link);
    });
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <WhatWeDo />
      <Services />
      <Offer />
      <Launches />
      <Performance />
      <Pricing />
      {/* Quotes hidden until we have real client testimonials */}
      <FaqSection />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
