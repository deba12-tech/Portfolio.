import Image from "next/image";
import { ExperienceMotion } from "@/components/editorial/ExperienceMotion";
import { CinematicNav } from "@/components/editorial/Cinematic";
import { DesignHandGallery } from "@/components/editorial/DesignHandGallery";
import { ParticleClash } from "@/components/editorial/ParticleClash";
import { CopyEmail } from "@/components/editorial/Interactions";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";

const media = "/editorial/";
const find = (slug: string) => projects.find(project => project.slug === slug)!;
const kodeye = find("kodeye"), lifelink = find("lifelink"), elisaa = find("elisaa"), rock = find("rock-inn-cafe"), cafe = find("cafe-pal");

function ArrowLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const external = href.startsWith("https://");
  return <a className={`cine-link ${className}`} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{children}<span aria-hidden="true">&#x2197;</span></a>;
}
function ProjectLinks({ project }: { project: typeof kodeye }) {
  return <div className="cine-project-links">{project.demoUrl && <ArrowLink href={project.demoUrl}>Live preview</ArrowLink>}<ArrowLink href={project.githubUrl}>Source code</ArrowLink></div>;
}
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="cine-label"><span aria-hidden="true">&#10022;</span> {children} <span aria-hidden="true">&#10022;</span></p>;
}
const designPortfolio = "https://technical-birthday-547990.framer.app/";
const skillGroups = [
 {n:"01",label:"Languages",code:"syntax",skills:["TypeScript","JavaScript","Python","HTML","CSS"],description:"The core languages I use to build web interfaces and backend logic."},
 {n:"02",label:"Frontend",code:"interface",skills:["React","Next.js","Vite","Tailwind CSS","Framer Motion","Recharts"],description:"Responsive interfaces, modern web apps, motion and data visualization."},
 {n:"03",label:"Backend & APIs",code:"server",skills:["FastAPI","SQLAlchemy","Alembic","REST APIs","JWT","OAuth 2.0"],description:"API development, authentication, database models and migrations."},
 {n:"04",label:"Data & storage",code:"database",skills:["SQLite","PostgreSQL","Supabase"],description:"Relational data, persistence and data-backed products."},
 {n:"05",label:"Tools & deployment",code:"workflow",skills:["Git","GitHub","Vercel","VS Code"],description:"Version control, development workflows and deployment."},
 {n:"06",label:"Browser & product",code:"product",skills:["Chrome Extensions","Manifest V3","PDF Generation"],description:"Browser-native experiences and practical product features."},
];

function TechChips({ project }: { project: typeof kodeye }) {
  return <div className="project-tech-chips" aria-label="Technologies used">{project.tech.map(tech=><span key={tech}>{tech}</span>)}</div>;
}
export default function Home() {
 return <ExperienceMotion>
  <a className="skip" href="#projects">Skip to projects</a><CinematicNav/>
  <main id="main" className="cinematic-site">
    <section id="hero" className="hero-sequence">
      <div className="cinema-hero">
      <div className="hero-grain" aria-hidden="true"/>
      <div className="hero-glow" aria-hidden="true"/>
      <h1 className="sr-only">Debangan Roy, Frontend Developer and AI Builder</h1>
      <svg className="cinema-wordmark" viewBox="0 0 1500 900" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="title-crimson" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f74862"/><stop offset="50%" stopColor="#ed173c"/><stop offset="100%" stopColor="#720816"/></linearGradient></defs>
        <g fill="url(#title-crimson)" fontFamily="Anton, Impact, sans-serif" fontWeight="400">
          <text className="name-top" x="18" y="442" fontSize="490" textLength="1464" lengthAdjust="spacingAndGlyphs">DEBANGAN</text>
          <text className="name-bottom" x="92" y="895" fontSize="515" textLength="1316" lengthAdjust="spacingAndGlyphs">ROY</text>
        </g>
      </svg>
      <figure className="cinema-avatar"><Image src={media+"animated-portrait.png"} alt="Original hand-drawn animated-style portrait of Debangan Roy in his red kurta" width={1145} height={1374} sizes="(max-width:700px) 80vw, 52vw" preload/></figure>
      <div className="hero-vignette" aria-hidden="true"/>
      <div className="hero-curtain" aria-hidden="true"/>
      <div className="hero-chapter" aria-hidden="true"><span>01 / CREATIVE COLLISION</span><strong>DESIGN × CODE</strong><i>↓</i></div>
      <div className="hero-foot">
        <div><span className="overline">B.TECH CSE STUDENT</span><strong>Frontend Developer <i/> AI Builder <i/> Designer</strong></div>
        <a href="#fusion" className="hero-scroll"><span>SCROLL TO EXPLORE</span><i aria-hidden="true"/></a>
        <div className="hero-social"><span className="overline">SOCIAL</span><strong><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><i/><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></strong></div>
      </div>
      </div>
    </section>

    <ParticleClash/>

    <section id="skills" className="technical-skills cine-section">
      <div className="technical-header">
        <div><SectionLabel>My Technical Stack</SectionLabel><h2 data-cine-reveal>Technical<br/><em>skills.</em></h2></div>
        <div className="technical-intro"><span>DEVELOPER / B.TECH CSE</span><p>I build real products, from responsive React interfaces to Python APIs, AI-powered tools, and browser extensions.</p><a className="cine-link" href="#projects">See what I&apos;ve built <span>↗</span></a></div>
      </div>
      <div className="technical-grid">
        {skillGroups.map(group=><article key={group.n} className={"technical-card technical-"+group.code}>
          <div className="tech-card-index"><span>{group.n} / {group.code.toUpperCase()}</span><span aria-hidden="true">✳</span></div>
          <h3>{group.label}</h3><p>{group.description}</p>
          <div className="tech-card-tags">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
        </article>)}
      </div>
      <div className="technical-bottom"><span>STACK / CURRENT TOOLKIT</span><span>Always learning. Always building.</span><ArrowLink href={siteConfig.github}>GitHub</ArrowLink></div>
    </section>


    <section id="projects" className="technical-projects cine-section">
      <SectionLabel>Development Projects</SectionLabel>
      <div className="gallery-v3-title" data-cine-reveal><h2>Built <em>with code.</em><br/>Designed to work<span>.</span></h2><p>Real products, purposeful interfaces and the systems behind them.</p></div>
      <div className="gallery-category"><span>01 / FEATURED BUILDS</span><span>REAL PROJECTS / SOURCE CODE</span></div>
      <div id="digital" className="digital-showcase">
        <article id="kodeye" className="digital-project digital-wide">
          <div className="digital-visual digital-kodeye" data-cine-mask>
            <div className="digital-number">01</div><Image src={media+"kodeye-dashboard.webp"} alt="Actual Kodeye dashboard" width={1500} height={717} sizes="90vw"/>
            <Image className="digital-detail" src={media+"kodeye-review.webp"} alt="Actual Kodeye code review screen" width={1500} height={721} sizes="35vw"/>
          </div>
          <div className="digital-info"><div><span>AI TOOL / FULL-STACK DEVELOPMENT</span><h3>Kodeye</h3><p>AI-powered code review with structured findings, PDF reports, database-backed issue tracking and GitHub integration.</p><TechChips project={kodeye}/></div><ProjectLinks project={kodeye}/></div>
        </article>
        <article id="lifelink" className="digital-project">
          <div className="digital-visual digital-lifelink" data-cine-mask><div className="digital-number">02</div><div className="digital-phone-row"><Image src={media+"lifelink-settings.webp"} alt="LifeLink settings" width={394} height={755} sizes="17vw"/><Image src={media+"lifelink-dashboard.webp"} alt="LifeLink dashboard" width={418} height={730} sizes="25vw"/><Image src={media+"lifelink-popup.webp"} alt="LifeLink popup" width={469} height={644} sizes="17vw"/></div></div>
          <div className="digital-info"><div><span>BROWSER EXTENSION / PRODUCT DESIGN</span><h3>LifeLink</h3><p>A privacy-first Chrome extension with local attention metrics, focus tracking and an Internet Receipt.</p><TechChips project={lifelink}/></div><ProjectLinks project={lifelink}/></div>
        </article>
        <article id="elisaa" className="digital-project">
          <div className="digital-visual digital-elisaa" data-cine-mask><div className="digital-number">03</div><Image src={media+"elisaa-hero.webp"} alt="Locally rendered Elisaa hospitality website" width={1400} height={875} sizes="45vw"/></div>
          <div className="digital-info"><div><span>HOSPITALITY / WEB DESIGN</span><h3>Elisaa</h3><p>A responsive hospitality website concept with editorial storytelling, menus and reservation links.</p><TechChips project={elisaa}/></div><ProjectLinks project={elisaa}/></div>
        </article>
      </div>
      <div className="archive-v3">{[rock,cafe].map((project,i)=><article key={project.slug}><span>0{i+4}</span><div><h3>{project.name}</h3><TechChips project={project}/></div><span>{i===0?"HOSPITALITY WEBSITE":"CAFE WEBSITE"}</span><ProjectLinks project={project}/></article>)}<ArrowLink href={siteConfig.github}>View all repositories</ArrowLink></div>
    </section>

    <section id="about" className="immersive-about" aria-label="About Debangan">
      <div className="about-stage">
        <Image className="about-art" src={media+"creative-scene.webp"} alt="Illustrated cinematic scene of Debangan working at his creative desk" width={1672} height={941} sizes="(max-width:700px) 210vw, 100vw"/>
        <div className="about-shade" aria-hidden="true"/>
        <div className="about-content">
          <SectionLabel>About Me</SectionLabel>
          <h2>I build things.<br/>Then make them <em>look right.</em></h2>
          <p>I&apos;m Debangan Roy, a B.Tech Computer Science and Engineering student at Siliguri Institute of Technology. I build full-stack apps, AI-powered tools and browser extensions. TypeScript and React are my home base, with Python and FastAPI on the backend. My design and video editing work shape how I approach interfaces, pacing and attention.</p>
          <div className="about-tags"><span>FRONTEND FIRST</span><span>FULL-STACK</span><span>AI BUILDER</span><span>VISUAL THINKER</span></div>
          <a className="collab-line" href="#contact">Happy to collaborate &#10022;</a>
        </div>
        <span className="about-scene-index">01 / IN MY ELEMENT</span>
      </div>
    </section>


    <DesignHandGallery/>

    <section id="contact" className="contact-v3">
      <div className="contact-top cine-section">
        <SectionLabel>Let&apos;s Connect</SectionLabel>
        <h2 data-cine-reveal>Make something<br/><em>worth remembering.</em></h2>
        <p>Open to internships, freelance projects and creative collaborations.</p>
      </div>
      <div className="contact-canvas">
        <div className="contact-bigword" aria-hidden="true">CREATE<br/>TOGETHER</div>
        <Image className="contact-avatar" src={media+"animated-portrait.png"} alt="" width={1145} height={1374} sizes="(max-width:700px) 80vw, 45vw"/>
        <div className="contact-overlay"/>
        <div className="contact-panel"><span><i className="available-dot"/> AVAILABLE FOR PROJECTS</span><h3>Have an idea?<br/>Let&apos;s build it.</h3><ArrowLink href={`mailto:${siteConfig.email}`}>Let&apos;s talk</ArrowLink><CopyEmail/></div>
      </div>
      <div className="contact-marquee" aria-hidden="true"><span>FRONTEND DEVELOPMENT &#10022; FULL-STACK &#10022; AI TOOLS &#10022; UI/UX &#10022; GRAPHIC DESIGN &#10022; FRONTEND DEVELOPMENT &#10022; FULL-STACK &#10022; AI TOOLS &#10022; UI/UX &#10022; GRAPHIC DESIGN &#10022;</span></div>
      <footer className="cine-footer footer-v3"><div><strong>DEBANGAN<span>.</span></strong><p>Frontend developer &amp; AI builder<br/>Siliguri, India</p></div><div><span>SITEMAP</span><a href="#hero">Home</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#about">About</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div><div><span>SOCIALS</span><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="https://instagram.com/nah.itz_krish" target="_blank" rel="noreferrer">Instagram</a><a href={designPortfolio} target="_blank" rel="noreferrer">Designer portfolio</a></div><p>&copy; {new Date().getFullYear()} Debangan Roy<br/><a href="#hero">Back to top &#8593;</a></p></footer>
    </section>
  </main>
 </ExperienceMotion>;
}



