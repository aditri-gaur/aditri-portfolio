import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import heroImage from "@/assets/aditri-hero.png";
const heroPortraitAsset = { url: heroImage };
const heroPortrait = heroPortraitAsset.url;
import projWebsite from "@/assets/project-website.jpg";
import projInfographic from "@/assets/project-infographic.jpg";
import projPresentation from "@/assets/project-presentation.jpg";

const SITE_URL = "https://aditri-portfolio-7phy.vercel.app";
const SITE_TITLE =
  "Aditri Gaur | AI-Powered Digital Creator | Websites, Presentations & AI Solutions";
const SITE_DESC =
  "Helping students, startups, and businesses bring ideas to life through websites, presentations, branding, content creation, and AI-powered digital solutions. Based in Delhi, India.";
const SITE_KEYWORDS = [
  "AI Digital Creator",
  "Portfolio Website Developer",
  "Canva Designer",
  "Presentation Designer",
  "Resume Writing Service",
  "AI Content Creator",
  "Infographic Designer",
  "Freelance Website Developer India",
  "Canva Designer Delhi",
  "AI Services India",
  "Resume Writing India",
  "Affordable Portfolio Website for Students",
  "AI-Powered Content Creation Services",
  "Professional Presentation Design Services",
  "ATS Resume Writing Services",
].join(", ");

const FAQ = [
  {
    q: "What services does Aditri Gaur offer?",
    a: "Website design and development, landing pages, PowerPoint and pitch-deck design, Canva graphics, infographics, ATS-friendly resume writing, AI content creation, prompt engineering, and research summaries.",
  },
  {
    q: "Where are you based and do you work with clients outside India?",
    a: "I'm based in Delhi, India, and work remotely with students, startups, and businesses across India and worldwide.",
  },
  {
    q: "How fast can you deliver a project?",
    a: "Most projects ship in 1–5 days. Landing pages and Canva graphics often turn around in 24–48 hours.",
  },
  {
    q: "How much does a portfolio website or pitch deck cost?",
    a: "Pricing is project-based and student-friendly. Share your brief on WhatsApp or email and you'll get a quote within 24 hours.",
  },
  {
    q: "Do you use AI tools in your workflow?",
    a: "Yes — ChatGPT, Gemini, Claude, NotebookLM, and Perplexity are part of how I research, write, and design faster without compromising quality.",
  },
  {
    q: "Can you write ATS-optimized resumes?",
    a: "Yes. Resumes are written in plain, parseable formats with keyword targeting so they pass Applicant Tracking Systems and still read well to humans.",
  },
];

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aditri Gaur",
  jobTitle: "AI-Powered Digital Creator",
  description: SITE_DESC,
  email: "mailto:shriaditrigaur@gmail.com",
  telephone: "+91-9354074676",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "DL",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Web Design",
    "Landing Pages",
    "Presentation Design",
    "Infographic Design",
    "Resume Writing",
    "AI Prompt Engineering",
    "Content Strategy",
    "Canva",
  ],
  sameAs: [
    "https://www.linkedin.com/in/aditri-gaur-180b3940b/",
    "https://github.com/aditri-gaur",
  ],
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Aditri Gaur",
  url: SITE_URL,
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aditri Gaur — AI-Powered Digital Creator",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.ico`,
  founder: { "@type": "Person", name: "Aditri Gaur" },
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9354074676",
    contactType: "customer service",
    email: "shriaditrigaur@gmail.com",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
  ],
};

const STRUCTURED_DATA = [
  PERSON_SCHEMA,
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
  FAQ_SCHEMA,
  BREADCRUMB_SCHEMA,
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { name: "keywords", content: SITE_KEYWORDS },
      { name: "author", content: "Aditri Gaur" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "googlebot", content: "index, follow" },
      // Geo / local SEO
      { name: "geo.region", content: "IN-DL" },
      { name: "geo.placename", content: "Delhi, India" },
      { name: "geo.position", content: "28.6139;77.2090" },
      { name: "ICBM", content: "28.6139, 77.2090" },
      // Open Graph
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Aditri Gaur" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:alt", content: "Aditri Gaur — AI-Powered Digital Creator" },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:creator", content: "@aditrigaur" },
      // Verification placeholders — fill in when ready
      // { name: "google-site-verification", content: "REPLACE_WITH_TOKEN" },
      // { name: "msvalidate.01", content: "REPLACE_WITH_BING_TOKEN" },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preload", as: "image", href: heroPortrait, fetchPriority: "high" },
    ],
  }),
  component: Portfolio,
});

const SERVICES = [
  { n: "01", t: "Small Website Creation", d: "Portfolio, landing, and business sites that build credibility and attract opportunities.", time: "2–5 days" },
  { n: "02", t: "Landing Page Design", d: "High-converting pages engineered for leads, inquiries, and sales.", time: "1–3 days" },
  { n: "03", t: "Canva Cover & Graphic Design", d: "Covers, posters, banners, and social graphics that elevate your brand image.", time: "1–2 days" },
  { n: "04", t: "PowerPoint Presentation Design", d: "Pitch decks and business slides that communicate ideas with clarity and force.", time: "1–4 days" },
  { n: "05", t: "Infographic Design", d: "Complex information simplified into visuals that improve communication and retention.", time: "1–3 days" },
  { n: "06", t: "Data Tables & Visual Reports", d: "Organized tables and dashboards that turn messy data into decisions.", time: "1–3 days" },
  { n: "07", t: "Creative Writing", d: "Articles, scripts, descriptions, and storytelling tailored to your audience.", time: "1–2 days" },
  { n: "08", t: "AI Prompt Engineering", d: "Custom prompts for ChatGPT, Gemini, and Claude that unlock real productivity.", time: "Same day–2 days" },
  { n: "09", t: "Document to Presentation", d: "Transform reports, PDFs, and notes into ready-to-present slides.", time: "1–3 days" },
  { n: "10", t: "Research Summaries", d: "Articles and reports condensed into clear insights and actionable takeaways.", time: "Same day–2 days" },
  { n: "11", t: "Content & AI Workflows", d: "Digital content production powered by AI workflows and productivity systems.", time: "1–5 days" },
];

const SKILLS = {
  Technical: ["Responsive Web Design", "Website Development", "Landing Pages", "Data Organization", "Presentation Development", "Digital Content"],
  Design: ["Canva", "Infographics", "Presentation Design", "Cover Pages", "Social Graphics", "Visual Storytelling", "Typography", "Branding", "UI/UX"],
  AI: ["Prompt Engineering", "ChatGPT Workflows", "Gemini", "AI Content Generation", "AI Research", "AI Automation", "Content Strategy"],
  Research: ["Online Research", "Fact Checking", "Summarization", "Competitive Analysis", "Data Interpretation", "Report Structuring"],
  Communication: ["Written Communication", "Creative Writing", "Presentation Skills", "Storytelling", "Client Communication", "Collaboration"],
};

const TOOLS = ["ChatGPT", "Gemini", "Claude", "NotebookLM", "Canva", "Google Docs", "Sheets", "Word", "PowerPoint", "Excel", "HTML", "Python", "GitHub", "Replit", "Lovable", "Perplexity"];

const PROJECTS = [
  {
    img: projWebsite,
    alt: "AI-powered personal portfolio website designed and developed by Aditri Gaur",
    tag: "Web · Personal",
    title: "AI-Powered Personal Portfolio",
    desc: "A modern responsive portfolio built to centralize services, projects and contact in one premium hub.",
    tools: "ChatGPT · Canva · HTML · Replit · Lovable",
  },
  {
    img: projInfographic,
    alt: "Educational infographic series designed by Aditri Gaur using Canva and AI research",
    tag: "Design · Academic",
    title: "Educational Infographic Series",
    desc: "Complex research distilled into visual summaries that improve retention and accessibility for students.",
    tools: "Canva · ChatGPT · Google Research",
  },
  {
    img: projPresentation,
    alt: "Professional PowerPoint presentation design by Aditri Gaur with AI-assisted slide writing",
    tag: "Decks · Sample",
    title: "AI-Assisted Presentation Design",
    desc: "Visually striking decks built with AI-assisted writing and modern slide design principles.",
    tools: "ChatGPT · Canva · PowerPoint",
  },
];

const CERTS = [
  { t: "AI Productivity & Prompt Engineering Workshop", o: "be10X", d: "2025", s: "AI Productivity · Prompt Engineering · Workflow Optimization" },
  { t: "Self-Learning Certifications", o: "Various Online Platforms", d: "Ongoing", s: "AI Applications · Digital Design · Research · Content" },
];

const TESTIMONIALS = [
  { q: "Aditri turned a rough brief into a polished landing page in days. Clean, fast, on-brand.", n: "Priya M.", r: "Founder, Boutique Studio" },
  { q: "The deck she designed helped us close our first investor meeting. Strong storytelling.", n: "Rohan K.", r: "Startup Co-founder" },
  { q: "Her infographics made our research finally clickable. Students actually read them now.", n: "Dr. A. Sharma", r: "Educator" },
];

function Portfolio() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StructuredData />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Testimonials />
      <FAQSection />
      <Contact />
      <Footer />
    </main>
  );
}

function StructuredData() {
  return (
    <>
      {STRUCTURED_DATA.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <nav className="container-x mx-auto flex max-w-[1400px] items-center justify-between py-5" aria-label="Primary">
        <a href="#top" className="text-display text-sm tracking-widest" aria-label="Aditri Gaur — home">
          AG<span className="text-accent">.</span>
        </a>
        <ul className="hidden gap-8 text-xs uppercase tracking-[0.18em] text-muted-foreground md:flex">
          <li><a href="#about" className="hover:text-foreground transition">About</a></li>
          <li><a href="#services" className="hover:text-foreground transition">Services</a></li>
          <li><a href="#work" className="hover:text-foreground transition">Work</a></li>
          <li><a href="#faq" className="hover:text-foreground transition">FAQ</a></li>
          <li><a href="#contact" className="hover:text-foreground transition">Contact</a></li>
        </ul>
        <a href="#contact" className="pill-solid hidden md:inline-flex">Hire Me →</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-32">
      <div className="container-x mx-auto max-w-[1400px]">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="whitespace-pre-line">uprising personal brand{"\n"}</span>
          <span className="hidden md:inline">→ Available for projects</span>
        </div>

        <div className="relative mt-8 flex flex-col items-center">
          {/* Portrait centered behind */}
          <div className="absolute left-1/2 top-10 -translate-x-1/2">
            <img
              src={heroPortrait}
              alt="Aditri Gaur — AI-Powered Digital Creator based in Delhi, India, specializing in websites, presentations, and AI-powered content"
              width={1366}
              height={780}
              fetchPriority="high"
              decoding="async"
              className="h-[58vh] w-auto max-w-none object-cover"
              style={{ maskImage: "linear-gradient(to bottom, black 70%, transparent)" }}
            />
          </div>

          {/* Single H1 for SEO — visually split across two lines */}
          <h1 className="relative z-10 text-center text-display fade-up" style={{ fontSize: "clamp(3.5rem, 16vw, 14rem)" }}>
            <span className="block">
              <span className="text-cream">ADI</span>
              <span className="stroke-text">TRI</span>
            </span>
            <span className="block -mt-[0.2em]" style={{ animationDelay: ".1s" }}>
              <span className="stroke-text">G</span>
              <span className="text-cream">AUR</span>
            </span>
            <span className="sr-only"> — AI-Powered Digital Creator</span>
          </h1>
        </div>

        <div className="relative z-10 mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-end">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
            AI-Powered<br />Digital Creator
          </p>
          <p className="text-base text-cream/90 md:text-lg max-w-md md:mx-auto md:text-center">
            Helping startups, students, and businesses bring ideas to life through websites, presentations, infographics, content and AI-powered solutions.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href="#work" className="pill-outline">View Portfolio</a>
            <a href="#contact" className="pill-solid">Book a Consultation</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["AI Workflows", "Websites", "Landing Pages", "Pitch Decks", "Infographics", "Canva Design", "Prompt Engineering", "Research", "Content"];
  const doubled = [...items, ...items];
  return (
    <section className="hairline mt-24 overflow-hidden border-b border-border py-8">
      <div className="flex whitespace-nowrap marquee">
        {doubled.map((it, i) => (
          <span key={i} className="text-display mx-8 text-3xl text-cream/80 md:text-5xl">
            {it} <span className="text-accent mx-4">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-12 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span>{n} — {label}</span>
      <span className="hidden md:inline">↘</span>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="container-x mx-auto max-w-[1400px] py-32">
      <SectionLabel n="01" label="About" />
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <h2 className="md:col-span-7 text-display" style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
          A student creator bridging <span className="text-accent">creativity</span>, <span className="stroke-text">technology</span> and AI.
        </h2>
        <div className="md:col-span-5 space-y-6 text-cream/85">
          <p>
            I'm Aditri Gaur — a student and AI-Powered Digital Creator helping individuals, startups, and businesses turn ideas into professional digital products: websites, decks, infographics, content, and AI workflows.
          </p>
          <p className="text-muted-foreground">
            What started as curiosity about AI and design has grown into hands-on work for real-world needs — fast, polished, and results-driven.
          </p>
          <div className="hairline pt-6 grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Mission</p>
              <p className="mt-2">Empower people to transform ideas into impactful results through creativity, tech and AI.</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Vision</p>
              <p className="mt-2">A trusted creator bridging creativity and technology for users worldwide.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="02" label="Services" />
      <h2 className="text-display mb-16" style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}>
        What I <span className="stroke-text">build</span> for you.
      </h2>
      <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <article key={s.n} className="group bg-background p-8 transition-colors duration-300 hover:bg-card">
            <div className="flex items-start justify-between">
              <span className="text-display text-3xl text-accent">{s.n}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.time}</span>
            </div>
            <h3 className="mt-10 text-display text-xl leading-tight">{s.t}</h3>
            <p className="mt-4 text-sm text-muted-foreground">{s.d}</p>
            <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cream opacity-0 transition-opacity group-hover:opacity-100">
              Discuss project →
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="03" label="Skills & Stack" />
      <div className="grid gap-16 md:grid-cols-12">
        <h2 className="md:col-span-5 text-display" style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
          Tools, craft & <span className="text-accent">capabilities</span>.
        </h2>
        <div className="md:col-span-7 space-y-10">
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} className="hairline pt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{cat}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((i) => (
                  <li key={i} className="pill-outline !py-2 !px-3 text-xs">{i}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="hairline pt-6">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Tools</p>
            <p className="text-display mt-4 text-2xl leading-snug md:text-3xl">
              {TOOLS.map((t, i) => (
                <span key={t}>
                  <span className="text-cream">{t}</span>
                  {i < TOOLS.length - 1 && <span className="text-accent mx-2">/</span>}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="04" label="Selected Work" />
      <h2 className="text-display mb-16" style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}>
        Recent <span className="stroke-text">projects</span>.
      </h2>
      <div className="space-y-24">
        {PROJECTS.map((p, idx) => (
          <article key={p.title} className={`grid gap-10 md:grid-cols-12 md:gap-16 ${idx % 2 ? "md:[direction:rtl]" : ""}`}>
            <div className="md:col-span-7 md:[direction:ltr]">
              <div className="relative overflow-hidden">
                <img src={p.img} alt={p.alt} width={1024} height={768} loading="lazy" decoding="async" className="w-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-5 md:[direction:ltr] flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.25em] text-accent">{p.tag}</p>
              <h3 className="text-display mt-4 text-3xl leading-tight md:text-5xl">{p.title}</h3>
              <p className="mt-6 text-cream/85">{p.desc}</p>
              <p className="hairline mt-8 pt-4 text-xs uppercase tracking-widest text-muted-foreground">
                {p.tools}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const exp = [
    {
      y: "2025 — Present",
      r: "AI-Powered Digital Creator",
      o: "Independent / Self-Directed Projects",
      d: "Designing presentations and infographics, building portfolio and landing-page websites, creating AI-powered content solutions, conducting research, and developing AI prompts and workflows.",
    },
    {
      y: "Ongoing",
      r: "Student Contributor",
      o: "Bharat National Public School",
      d: "Research assignments, presentation creation, content development, digital design projects, and technology-based learning initiatives.",
    },
  ];
  return (
    <section id="experience" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="05" label="Experience" />
      <div className="space-y-px bg-border">
        {exp.map((e) => (
          <div key={e.r} className="grid bg-background gap-6 py-10 md:grid-cols-12">
            <p className="md:col-span-2 text-xs uppercase tracking-widest text-muted-foreground">{e.y}</p>
            <div className="md:col-span-4">
              <h3 className="text-display text-2xl">{e.r}</h3>
              <p className="mt-2 text-sm text-accent">{e.o}</p>
            </div>
            <p className="md:col-span-6 text-cream/80">{e.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="06" label="Certifications" />
      <div className="grid gap-px bg-border md:grid-cols-2">
        {CERTS.map((c) => (
          <div key={c.t} className="bg-background p-8">
            <p className="text-xs uppercase tracking-widest text-accent">{c.o} · {c.d}</p>
            <h3 className="text-display mt-4 text-2xl leading-tight">{c.t}</h3>
            <p className="mt-4 text-sm text-muted-foreground">{c.s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="07" label="Testimonials" />
      <div className="grid gap-px bg-border md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.n} className="bg-background p-8">
            <span className="text-display text-5xl text-accent">"</span>
            <blockquote className="mt-4 text-cream/90">{t.q}</blockquote>
            <figcaption className="hairline mt-8 pt-4 text-xs uppercase tracking-widest">
              <span className="text-cream">{t.n}</span>
              <span className="text-muted-foreground"> — {t.r}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border">
      <SectionLabel n="09" label="Contact" />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-display" style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}>
            Have a <span className="stroke-text">project</span>?<br />
            Let's <span className="text-accent">talk.</span>
          </h2>
          <p className="mt-8 max-w-lg text-cream/85">
            Whether you need a website, a pitch deck, an infographic, or an AI workflow — tell me what you're building. I reply within 24 hours.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="mailto:shriaditrigaur@gmail.com" className="pill-solid">Hire Me</a>
            <a href="https://wa.me/919354074676" target="_blank" rel="noreferrer" className="pill-outline">WhatsApp</a>
            <a href="mailto:shriaditrigaur@gmail.com" className="pill-outline">Book a Consultation</a>
          </div>
        </div>
        <div className="md:col-span-5 space-y-6">
          {[
            { l: "Email", v: "shriaditrigaur@gmail.com", h: "mailto:shriaditrigaur@gmail.com" },
            { l: "WhatsApp", v: "+91 9354074676", h: "https://wa.me/919354074676" },
            { l: "LinkedIn", v: "linkedin.com/in/aditri-gaur-180b3940b/", h: "https://www.linkedin.com/in/aditri-gaur-180b3940b/" },
            { l: "GitHub", v: "@aditri-gaur", h: "https://github.com/aditri-gaur" },
            { l: "Resume", v: "Coming Soon", h: "#" },
          ].map((c) => (
            <a key={c.l} href={c.h} className="hairline flex items-center justify-between pt-4 group">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{c.l}</span>
              <span className="text-display text-lg group-hover:text-accent transition-colors">{c.v} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-x mx-auto max-w-[1400px] py-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs uppercase tracking-widest text-muted-foreground">
        <p>© 2026 Aditri Gaur — AI-Powered Digital Creator</p>
        <p>Designed & built with creativity + AI</p>
      </div>
    </footer>
  );
}

function FAQSection() {
  return (
    <section id="faq" className="container-x mx-auto max-w-[1400px] py-32 border-t border-border" aria-labelledby="faq-heading">
      <SectionLabel n="08" label="FAQ" />
      <div className="grid gap-12 md:grid-cols-12">
        <h2 id="faq-heading" className="md:col-span-5 text-display" style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
          Frequently <span className="text-accent">asked</span>.
        </h2>
        <dl className="md:col-span-7 space-y-px bg-border">
          {FAQ.map((f) => (
            <div key={f.q} className="bg-background p-6">
              <dt className="text-display text-lg leading-snug text-cream">{f.q}</dt>
              <dd className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
