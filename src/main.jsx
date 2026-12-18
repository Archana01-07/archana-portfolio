import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, ExternalLink,
  Figma, Github, Linkedin, Mail, MoveUpRight, Sparkles, Layers,
  MousePointer2, MonitorSmartphone, Code2, GraduationCap, Award,
  BriefcaseBusiness, Check, Copy, ChevronDown
} from "lucide-react";
import "./styles.css";

const links = {
  linkedin: "https://www.linkedin.com/in/archana-sr-67a0b7355/",
  github: "https://github.com/Archana01-07",
  email: "mailto:sr.archana01@gmail.com"
};

const projects = [
  {
    id: "campusgo", number: "01", title: "CampusGo",
    category: "Product design", type: "Product concept",
    description: "A student-powered campus delivery experience that connects people who need something with students already on the move.",
    role: "Product design · UX strategy · Prototyping",
    year: "2026", accent: "peach", tag: "Campus life",
    challenge: "Campus deliveries can feel fragmented. Students need a simple way to request everyday items, while other students need a clear way to discover and complete nearby requests.",
    approach: "Mapped the requester and runner journeys, explored the service model, and shaped the core flow around discovery, order creation, runner selection, pickup and delivery tracking.",
    outcome: "A connected experience concept that makes the delivery journey easier to understand for both sides of the campus community.",
    bullets: ["Mapped user needs and key service touchpoints", "Designed requester and runner journeys", "Structured order, pickup and delivery tracking flows"],
    links: [
      ["Case study video", "https://youtu.be/KoNmYis5GRc"],
      ["UX case study", "https://www.figma.com/make/XKUmfZVaKGi11mbKPORqOb/CampusGo-UX-Case-Study?t=H3upTe6lGW6A2J3y-1"],
      ["Prototype", "https://www.figma.com/design/32WfTOOUDdb4A9zVeub5fb/CampusGo-Prototype?node-id=0-1&t=MFDVfnXMTJYUVqXa-1"]
    ]
  },
  {
    id: "paisaplan", number: "02", title: "PaisaPlan",
    category: "Product design", type: "Dashboard",
    description: "A personal finance and monthly budget tracker designed to make spending patterns easier to understand and act on.",
    role: "UX design · Dashboard design · Data visualisation",
    year: "2026", accent: "lavender", tag: "Personal finance",
    challenge: "People need a quick overview of their money without having to interpret scattered transactions, budgets and category totals.",
    approach: "Organised the experience around a monthly snapshot, transactions, expense entry, budgets and insights. Used hierarchy, charts and progress indicators to make financial information scannable.",
    outcome: "A multi-screen finance dashboard concept that brings income, spending and budget progress into one clear view.",
    bullets: ["Designed six desktop screens", "Created dashboard, transactions, expense entry and budget views", "Used charts and progress indicators to clarify spending patterns"],
    links: [["Figma design", "https://www.figma.com/design/7CcnNgCHuHoOjL5XjVyWnT/Personal-Finance-and-Budget-Tracker?t=MFDVfnXMTJYUVqXa-1"]]
  },
  {
    id: "eightx", number: "03", title: "8x",
    category: "Web design", type: "Website redesign",
    description: "A website redesign exploring a clearer, more consistent digital identity and a more focused browsing experience.",
    role: "UX research · Visual direction · Web design",
    year: "2026", accent: "blue", tag: "Brand experience",
    challenge: "The existing web experience needed a more cohesive content hierarchy and stronger visual consistency across its touchpoints.",
    approach: "Reviewed the existing 8x.life and e2.vc experiences, explored the content structure, and developed a unified visual direction with a more intentional hierarchy.",
    outcome: "A refreshed website direction supported by research, design exploration and a clickable prototype.",
    bullets: ["Reviewed existing website structure and content", "Explored a unified visual direction", "Developed the redesign and interactive prototype"],
    links: [
      ["Figma design", "https://www.figma.com/design/VUZbIrhzWGYRfhoNPFQNg3/8x-figma?node-id=0-1&t=MFDVfnXMTJYUVqXa-1"],
      ["Research & design process", "https://www.loom.com/share/b3892f685c4b4a10b0a4ae9b58ae7a3d"],
      ["Website prototype", "https://www.loom.com/share/fc4618ed8b6a4a2fb9bba7193d70f3e5"]
    ]
  },
  {
    id: "healthcare", number: "04", title: "Healthcare App",
    category: "Mobile UX", type: "Mobile application",
    description: "A mobile healthcare experience bringing essential patient actions into a simple, approachable flow.",
    role: "UX design · Wireframing · Prototyping",
    year: "2025", accent: "mint", tag: "Healthcare",
    challenge: "Healthcare tasks can span multiple disconnected steps, from finding a doctor to booking an appointment and locating pharmacy services.",
    approach: "Structured the experience around authentication, doctor discovery, appointments and pharmacy search. Focused on clear actions, reusable input variants and confirmation states.",
    outcome: "A mobile app concept with connected patient journeys and consistent interaction patterns.",
    bullets: ["Designed authentication and doctor discovery flows", "Mapped appointments and pharmacy search", "Created reusable input variants and confirmation states"],
    links: [["Figma design", "https://www.figma.com/design/qrShzSo2eEgZwQVOlhZEEk/Health-Care-App?node-id=1669-162202&t=MFDVfnXMTJYUVqXa-1"]]
  },
  {
    id: "travel", number: "05", title: "Travel Design",
    category: "Web design", type: "Landing page",
    description: "A travel website landing page concept built around an expressive hero, clear navigation and a focused booking action.",
    role: "Visual design · Web layout · UI design",
    year: "2025", accent: "sand", tag: "Travel",
    challenge: "A travel landing page needs to create a sense of place while making the next step obvious.",
    approach: "Built a desktop-first composition with a strong aircraft-led hero, clear navigation and a visible booking call to action.",
    outcome: "A focused landing page concept balancing visual storytelling and straightforward navigation.",
    bullets: ["Designed a desktop landing page", "Established navigation and booking CTA hierarchy", "Created an aircraft-led hero composition"],
    links: [["Figma design", "https://www.figma.com/design/M6Bs6ryLEomAhPzzqCVbGY/Travel-Design?node-id=0-1&t=89dKGfiMK03i3bWI-1"]]
  }
];

const experiences = [
  { role: "Research Intern", company: "SRM Group", date: "Jan 2026 — Present", text: "Contribute to responsive interfaces for the SRM Dental College & Hospital website as part of a six-member team. Translate requirements into website pages and refine the experience through mentor reviews." },
  { role: "UI/UX Design Intern", company: "Infyntrek Systems", date: "Sep 2025 — Dec 2025", text: "Worked on responsive wireframes and prototypes using Figma and FigJam, collaborating with a cross-functional team to shape user-friendly digital experiences." },
  { role: "Web Development Intern", company: "VaultofCodes", date: "Aug 2025 — Sep 2025", text: "Built responsive web interfaces using HTML, CSS and JavaScript, with interactive behaviour through DOM manipulation." }
];

function ProjectVisual({ project, large = false }) {
  return (
    <div className={`project-visual visual-${project.accent} ${large ? "visual-large" : ""}`}>
      <div className="visual-topline"><span>{project.tag}</span><span>ARCHANA / {project.number}</span></div>
      {project.id === "campusgo" && <div className="mock-campus">
        <div className="mock-brand">campus<span>go.</span></div><div className="mock-greeting">What do you need<br/>today?</div>
        <div className="mock-search">⌕ &nbsp; Search campus essentials</div>
        <div className="mock-cats"><i>☕<small>Food</small></i><i>📚<small>Books</small></i><i>🛍<small>Essentials</small></i></div>
        <div className="mock-delivery"><b>On the way</b><span>Order #CG204 · 8 min away</span><div className="progress"><i/></div></div>
      </div>}
      {project.id === "paisaplan" && <div className="mock-finance">
        <div className="finance-head"><b>Good morning, Archana</b><span>September overview ↗</span></div>
        <div className="finance-balance"><small>Total balance</small><strong>₹13,460</strong><span>↑ You're within your monthly budget</span></div>
        <div className="finance-stats"><i><small>Income</small><b>₹32,000</b></i><i><small>Expenses</small><b>₹18,540</b></i></div>
        <div className="bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
      </div>}
      {project.id === "eightx" && <div className="mock-eight"><div className="eight-nav">8x <span>Work&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div><div className="eight-hero">Make room<br/>for <em>what's next.</em></div><div className="eight-foot">A new perspective on digital experiences <ArrowUpRight size={17}/></div></div>}
      {project.id === "healthcare" && <div className="phone-mock"><div className="phone-notch"/><div className="phone-greet">Hello, Alex 👋<small>How are you feeling today?</small></div><div className="health-card"><span>Find a specialist</span><b>Care that<br/>starts here.</b><div className="health-circle">✚</div></div><div className="health-row"><i>◉<small>Doctors</small></i><i>▣<small>Appointments</small></i><i>⌕<small>Pharmacy</small></i></div><div className="health-appointment">Upcoming appointment<br/><b>Dr. Olivia · 10:30 AM</b></div></div>}
      {project.id === "travel" && <div className="travel-mock"><div className="travel-nav">WAYFARER <span>Explore&nbsp;&nbsp; Destinations&nbsp;&nbsp; Journal</span></div><div className="travel-title">The world<br/>is <em>waiting.</em></div><div className="plane">✈</div><div className="travel-cta">Find your next journey ↗</div></div>}
      <div className="visual-caption"><span>{project.type}</span><span>Selected work · {project.year}</span></div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject, menuOpen]);

  const categories = ["All", "Product design", "Web design", "Mobile UX"];
  const visibleProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);
  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("sr.archana01@gmail.com"); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = links.email; }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <a className="wordmark" href="#home" onClick={closeMenu}>AS<span>.</span></a>
        <nav className={menuOpen ? "nav-open" : ""}>
          <a href="#work" onClick={closeMenu}>Work <span>01</span></a>
          <a href="#about" onClick={closeMenu}>About <span>02</span></a>
          <a href="#experience" onClick={closeMenu}>Experience <span>03</span></a>
          <a href="#contact" onClick={closeMenu}>Contact <span>04</span></a>
          <a className="nav-resume" href="/Archana_SR_Product_Design_Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <div className="hero-kicker"><span className="status-dot"/> AVAILABLE FOR SELECT OPPORTUNITIES <span className="kicker-year">CHENNAI, INDIA · 2026</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow">HELLO, I'M ARCHANA — PRODUCT DESIGNER</p>
              <h1>Thoughtful design.<br/><em>Meaningful</em> experiences.</h1>
              <p className="hero-description">I turn ideas into clear, intuitive digital experiences — bringing together user-centred design, visual storytelling and a little bit of frontend thinking.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17}/></a>
                <a className="text-link" href="#about">A little about me <ArrowUpRight size={15}/></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Abstract composition representing design and creativity">
              <div className="art-label art-label-one">DESIGNING WITH INTENTION</div>
              <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
              <div className="art-shape shape-blob"/><div className="art-shape shape-disc"/>
              <div className="art-star">✳</div><div className="art-cross">+</div>
              <div className="art-sticker">curiosity<br/>in progress ↗</div>
              <div className="art-label art-label-two">USER FIRST / ALWAYS</div>
            </div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/><span>DESIGN · THINK · BUILD</span></div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-inner"><span className="eyebrow">MY APPROACH</span><p>Good design isn't just how it looks.<br/><em>It's how naturally it works.</em></p><span className="intro-mark">✳</span></div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>A few things I've<br/><em>put into the world.</em></h2></div><p className="section-aside">A collection of product explorations, interfaces and experiences shaped by curiosity and care.</p></div>
          <div className="filter-row" role="group" aria-label="Filter projects">{categories.map(c => <button key={c} className={filter === c ? "filter active" : "filter"} onClick={() => setFilter(c)}>{c}</button>)}<span className="project-count">{String(visibleProjects.length).padStart(2,"0")} PROJECTS</span></div>
          <div className="project-grid">{visibleProjects.map((p, i) => <article className={`project-card ${i === 0 && filter === "All" ? "project-featured" : ""}`} key={p.id}>
            <button className="project-open" onClick={() => setActiveProject(p)} aria-label={`Open ${p.title} case study`}><ProjectVisual project={p} large={i === 0 && filter === "All"}/><span className="open-indicator"><ArrowUpRight size={19}/></span></button>
            <div className="project-meta"><span>{p.number} / {p.category.toUpperCase()}</span><span>{p.year}</span></div>
            <button className="project-title-button" onClick={() => setActiveProject(p)}><h3>{p.title}</h3><ArrowUpRight size={19}/></button>
            <p className="project-desc">{p.description}</p>
          </article>)}</div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-layout">
            <div className="about-left"><p className="eyebrow">02 / A LITTLE ABOUT ME</p><h2>Designer by<br/>curiosity. <em>Builder</em><br/>by nature.</h2><div className="about-stamp">THINK<br/>HUMAN<br/>FIRST <span>✳</span></div></div>
            <div className="about-right"><p className="about-lead">I'm Archana, a Computer Science & Design undergraduate interested in the space where people, products and technology meet.</p><p>I'm drawn to understanding how people think, simplifying complicated flows and creating interfaces that feel considered and easy to use. I enjoy moving between the big picture — the problem and the journey — and the small details that make an interface feel right.</p><p>My design work is informed by frontend knowledge, which helps me think about both the experience and how it can come to life.</p>
              <div className="about-facts"><div><span>01</span><b>Human-centred</b><small>Start with people, not screens.</small></div><div><span>02</span><b>Detail-aware</b><small>Care in every interaction.</small></div><div><span>03</span><b>Always learning</b><small>Curiosity keeps me moving.</small></div></div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap">
          <div className="section-heading"><div><p className="eyebrow">MY TOOLKIT</p><h2>Ideas to interface,<br/><em>and everything between.</em></h2></div><p className="section-aside">A mix of design craft, technical understanding and tools that help me explore ideas.</p></div>
          <div className="skills-grid">
            <div className="skill-card"><Figma/><span>01 / DESIGN TOOLS</span><h3>Design & collaboration</h3><p>Figma, FigJam, Figma Make, Canva</p></div>
            <div className="skill-card"><MousePointer2/><span>02 / DESIGN PRACTICE</span><h3>Experience design</h3><p>User flows, wireframing, prototyping, visual hierarchy, responsive design, component variants</p></div>
            <div className="skill-card"><Code2/><span>03 / TECHNICAL</span><h3>Frontend foundations</h3><p>React.js, HTML, CSS, JavaScript, Tailwind CSS, Git</p></div>
            <div className="skill-card"><Sparkles/><span>04 / EXPLORATION</span><h3>AI-assisted workflows</h3><p>ChatGPT, Claude, Gemini, Canva AI, Figma Agent, Google Antigravity</p></div>
          </div>
        </section>

        <section className="experience-section" id="experience"><div className="section-wrap">
          <div className="section-heading"><div><p className="eyebrow">03 / EXPERIENCE</p><h2>Learning by<br/><em>making things.</em></h2></div><p className="section-aside">Every experience has added a new perspective to how I think, collaborate and create.</p></div>
          <div className="timeline">{experiences.map((e,i)=><div className="timeline-item" key={e.company}><div className="timeline-index">0{i+1}</div><div className="timeline-main"><h3>{e.role}</h3><b>{e.company}</b><p>{e.text}</p></div><span className="timeline-date">{e.date}</span></div>)}</div>
        </div></section>

        <section className="education-section section-wrap">
          <div className="section-heading"><div><p className="eyebrow">A FOUNDATION TO BUILD ON</p><h2>Learning, exploring<br/><em>and growing.</em></h2></div></div>
          <div className="education-grid">
            <div className="education-item"><GraduationCap/><span>2024 — 2028 · EXPECTED</span><h3>B.E. Computer Science & Design</h3><p>Easwari Engineering College</p><small>CGPA: 8.97 / 10</small></div>
            <div className="education-item"><GraduationCap/><span>ONGOING</span><h3>B.S. Data Science & Applications</h3><p>IIT Madras · Diploma Level</p><small>CGPA: 7.0 / 10</small></div>
          </div>
          <div className="recognition"><div><Award/><span>RECOGNITION</span></div><p><b>Runner-Up</b> — VisAIon Hacks 2025, FaceBank</p><p><b>Second Runner-Up</b> — HackHerthon, VIREX</p></div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-wrap">
          <p className="eyebrow">04 / WHAT'S NEXT?</p><h2>Have a good<br/>problem to <em>solve?</em></h2><p className="contact-copy">I'm always happy to connect, exchange ideas and explore opportunities to create thoughtful digital products.</p>
          <a className="contact-email" href={links.email}>Let's talk <ArrowUpRight/></a>
          <div className="contact-bottom"><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Email copied" : "sr.archana01@gmail.com"}</button><div className="social-links"><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={links.email} aria-label="Email"><Mail/></a></div></div>
        </div></section>
      </main>

      <footer className="footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#home">AS<span>.</span></a><span>DESIGNED WITH INTENTION · © 2026 ARCHANA SR</span><a href="#home">BACK TO TOP ↑</a></div></footer>

      {activeProject && <div className="modal-backdrop" onMouseDown={(e) => { if(e.target === e.currentTarget) setActiveProject(null); }}>
        <section className="case-modal" role="dialog" aria-modal="true" aria-label={`${activeProject.title} case study`}>
          <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X/></button>
          <div className="modal-content">
            <p className="eyebrow">{activeProject.number} / {activeProject.category.toUpperCase()} · {activeProject.year}</p>
            <h2>{activeProject.title}</h2><p className="modal-intro">{activeProject.description}</p>
            <ProjectVisual project={activeProject} large/>
            <div className="modal-role"><span>MY ROLE</span><b>{activeProject.role}</b></div>
            <div className="case-columns"><div><span>THE CHALLENGE</span><p>{activeProject.challenge}</p></div><div><span>THE APPROACH</span><p>{activeProject.approach}</p></div></div>
            <div className="case-outcome"><span>THE OUTCOME</span><p>{activeProject.outcome}</p></div>
            <div className="case-bullets"><span>WHAT I WORKED ON</span>{activeProject.bullets.map(b=><p key={b}><Check size={15}/>{b}</p>)}</div>
            <div className="modal-links"><span>EXPLORE THE PROJECT</span>{activeProject.links.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={16}/></a>)}</div>
          </div>
        </section>
      </div>}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
