import Image from "next/image";
import { ExperienceMotion } from "@/components/editorial/ExperienceMotion";
import { HeroWordmark } from "@/components/editorial/HeroArtwork";
import { CinematicNav } from "@/components/editorial/Cinematic";
import { DesignHandGallery } from "@/components/editorial/DesignHandGallery";
import { ParticleClash } from "@/components/editorial/ParticleClash";
import { PortfolioChat } from "@/components/editorial/PortfolioChat";
import { TechnicalStack } from "@/components/editorial/TechnicalStack";
import { ContactForm } from "@/components/editorial/ContactForm";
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
const designPortfolio = "https://technical-birthday-547990.framer.app/";
const skillGroups = [
 {n:"01",label:"Languages",code:"syntax",skills:["TypeScript","JavaScript","Python","HTML","CSS"],description:"The core languages I use to build web interfaces and backend logic."},
 {n:"02",label:"Frontend",code:"interface",skills:["React","Next.js","Vite","Tailwind CSS","Framer Motion","Recharts","Shadcn/UI"],description:"Responsive interfaces, modern web apps, motion and data visualization."},
 {n:"03",label:"Backend & APIs",code:"server",skills:["Node.js","Express.js","FastAPI","SQLAlchemy","Alembic","REST APIs","JWT","OAuth 2.0"],description:"API development, authentication, database models and migrations."},
 {n:"04",label:"Data & storage",code:"database",skills:["SQLite","PostgreSQL","Supabase","MongoDB","Firebase"],description:"Relational data, persistence and data-backed products."},
 {n:"05",label:"Tools & deployment",code:"workflow",skills:["Git","GitHub","Vercel","VS Code","Postman","Figma"],description:"Version control, development workflows and deployment."},
 {n:"06",label:"Browser & product",code:"product",skills:["Chrome Extensions","Manifest V3","PDF Generation"],description:"Browser-native experiences and practical product features."},
];

function TechChips({ project }: { project: typeof kodeye }) {
  return <div className="project-tech-chips" aria-label="Technologies used">{project.tech.map(tech=><span key={tech}>{tech}</span>)}</div>;
}
export default function Home() {
 return <ExperienceMotion>
  <a className="skip" href="#projects">Skip to projects</a><CinematicNav/>
      <div className="hero-opening" aria-hidden="true">
        <svg className="hero-hello" viewBox="25 25 560 220" focusable="false">
          <path className="hero-hello-ink" pathLength="1" d="M38 218 C64 199 101 133 112 76 C118 42 104 36 91 58 C70 91 62 160 65 215 C77 178 99 148 122 145 C145 141 151 154 141 178 C131 202 137 219 154 219 C174 220 191 199 206 177 C225 173 250 151 245 139 C242 128 229 128 216 142 C197 161 191 191 203 208 C213 224 237 226 259 207 C278 188 299 138 314 91 C325 59 322 42 310 43 C292 44 273 95 268 143 C262 189 267 220 283 221 C303 221 320 198 334 179 C353 155 373 104 380 69 C386 42 377 36 365 48 C344 68 331 132 330 177 C330 207 335 222 351 222 C370 224 390 200 404 181 C418 155 440 139 465 143 C492 149 499 174 485 199 C473 221 447 229 425 217 C404 205 402 184 417 162 C431 144 456 140 477 151 C491 162 501 175 519 169 C538 164 554 145 566 133"/>
        </svg>
      </div>
  <main id="main" className="cinematic-site">
    <section id="hero" className="hero-sequence">
      <div className="cinema-hero">
      <div className="hero-grain" aria-hidden="true"/>
      <div className="hero-glow" aria-hidden="true"/>
      <h1 className="sr-only">Debangan Roy, Full Stack Developer, Software Developer, UI/UX Designer, Graphic Designer and AI Builder</h1>
      <HeroWordmark/>
      <figure className="cinema-avatar"><Image unoptimized src={media+"animated-portrait.webp"} alt="Original hand-drawn animated-style portrait of Debangan Roy in his red kurta" width={1145} height={1374} sizes="(max-width:700px) 80vw, 52vw" preload/></figure>
      <div className="hero-vignette" aria-hidden="true"/>
      <div className="hero-curtain" aria-hidden="true"/>
      <div className="hero-chapter" aria-hidden="true"><span>01 / CREATIVE COLLISION</span><strong>DESIGN × CODE</strong><i>↓</i></div>
      <div className="hero-foot">
        <div><span className="overline">B.TECH CSE STUDENT</span><strong className="hero-roles"><span>Full Stack Developer,</span><span>Software Developer,</span><span>UI/UX Designer,</span><span>Graphic Designer,</span><span>AI Builder</span></strong></div>
        <a href="#fusion" className="hero-scroll"><span>SCROLL TO EXPLORE</span><i aria-hidden="true"/></a>
        <div className="hero-social"><span className="overline">SOCIAL</span><strong><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><i/><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></strong><a className="hero-resume" href="/Debangan-Roy-Resume.pdf" target="_blank" rel="noreferrer">RÉSUMÉ <span aria-hidden="true">&#x2197;</span></a></div>
      </div>
      </div>
    </section>

    <ParticleClash/>

    <section id="skills" className="technical-skills cine-section">
      <div className="technical-header">
        <h2 data-cine-reveal>Technical <em>skills.</em></h2>
        <div className="technical-intro"><p>React and TypeScript for the interface. Python and FastAPI for the backend. The tools I use to take a project from idea to deployment.</p><a className="cine-link" href="#projects">See my projects <span>↗</span></a></div>
      </div>
      <TechnicalStack groups={skillGroups}/>
      <div className="technical-bottom"><p>My development work is open to explore on GitHub.</p><ArrowLink href={siteConfig.github}>GitHub repositories</ArrowLink></div>
    </section>


    <section id="projects" className="technical-projects cine-section">
      <div className="gallery-v3-title" data-cine-reveal><h2>Selected <em>projects.</em></h2><p>AI tools, browser extensions and websites for real businesses.</p></div>
      <div id="digital" className="digital-showcase">
        <article id="kodeye" className="digital-project digital-wide">
          <div className="digital-visual digital-kodeye" data-cine-mask>
            <Image unoptimized src={media+"kodeye-dashboard.webp"} alt="Actual Kodeye dashboard" width={1500} height={717} sizes="90vw"/>
            <Image unoptimized className="digital-detail" src={media+"kodeye-review.webp"} alt="Actual Kodeye code review screen" width={1500} height={721} sizes="35vw"/>
          </div>
          <div className="digital-info"><div><span>AI-powered developer tool</span><h3>Kodeye</h3><p>AI-powered code review with structured findings, PDF reports, database-backed issue tracking and GitHub integration.</p><TechChips project={kodeye}/></div><ProjectLinks project={kodeye}/></div>
        </article>
        <article id="lifelink" className="digital-project">
          <div className="digital-visual digital-lifelink" data-cine-mask><div className="digital-phone-row"><Image unoptimized src={media+"lifelink-settings.webp"} alt="LifeLink settings" width={394} height={755} sizes="17vw"/><Image unoptimized src={media+"lifelink-dashboard.webp"} alt="LifeLink dashboard" width={418} height={730} sizes="25vw"/><Image unoptimized src={media+"lifelink-popup.webp"} alt="LifeLink popup" width={469} height={644} sizes="17vw"/></div></div>
          <div className="digital-info"><div><span>Privacy-first browser extension</span><h3>LifeLink</h3><p>A privacy-first Chrome extension with local attention metrics, focus tracking and an Internet Receipt.</p><TechChips project={lifelink}/></div><ProjectLinks project={lifelink}/></div>
        </article>
        <article id="elisaa" className="digital-project">
          <div className="digital-visual digital-elisaa" data-cine-mask><Image unoptimized src={media+"elisaa-hero.webp"} alt="Locally rendered Elisaa hospitality website" width={1400} height={875} sizes="45vw"/></div>
          <div className="digital-info"><div><span>Hospitality website</span><h3>Elisaa</h3><p>A responsive hospitality website concept with editorial storytelling, menus and reservation links.</p><TechChips project={elisaa}/></div><ProjectLinks project={elisaa}/></div>
        </article>
      </div>
      <div className="archive-v3"><h3 className="archive-heading">More web work</h3>{[rock,cafe].map(project=><article key={project.slug} id={project.slug}><div><h3>{project.name}</h3><p>{project.description}</p><TechChips project={project}/></div><ProjectLinks project={project}/></article>)}<ArrowLink href={siteConfig.github}>View all repositories</ArrowLink></div>
    </section>

    <section id="about" className="immersive-about" aria-label="About Debangan">
      <div className="about-stage">
        <Image unoptimized className="about-art" src={media+"creative-scene.webp"} alt="Illustrated cinematic scene of Debangan working at his creative desk" width={1672} height={941} sizes="(max-width:700px) 210vw, 100vw"/>
        <div className="about-shade" aria-hidden="true"/>
        <div className="about-content">
          <p className="cine-label">About me</p>
          <h2>I like building<br/><em>things that work.</em></h2>
          <p>I&apos;m Debangan Roy, a Computer Science and Engineering student at Siliguri Institute of Technology. I spend most of my time building software, and I&apos;m equally interested in how it looks and feels. My work spans full-stack apps, AI tools and browser extensions; design and video editing are a big part of how I approach them.</p>
          <a className="collab-line" href="#contact">Let&apos;s work together &#x2197;</a>
        </div>
      </div>
    </section>



    <section id="experience" className="career-section cine-section">
      <div className="career-head">
        <h2 data-cine-reveal>Experience <em>&amp; education.</em></h2>
        <div className="career-cta"><p>My professional background and academic journey, available as a one-page résumé.</p><a className="career-download" href="/Debangan-Roy-Resume.pdf" download="Debangan-Roy-Resume.pdf">Download résumé <span aria-hidden="true">&#8595;</span></a><a className="career-view" href="/Debangan-Roy-Resume.pdf" target="_blank" rel="noreferrer">View PDF &#x2197;</a></div>
      </div>
      <div className="career-grid">
        <div className="career-column">
          <h3>Work experience</h3>
          <article className="career-entry" data-cine-reveal><span className="career-date">Oct 2026 – Dec 2026</span><h4>Designer &amp; Social Media Manager</h4><p className="career-company">Sambhala Food Products Pvt. Ltd.</p><p>Designed brand creatives and digital campaigns, creating social media content and supporting the brand&apos;s digital marketing.</p></article>
          <article className="career-entry" data-cine-reveal><span className="career-date">College round, 2025</span><h4>Smart India Hackathon</h4><p className="career-company">Runner-up · CivicConnect</p><p>Worked on the backend of a civic issue reporting platform, including AI-assisted duplicate detection, as part of a six-person team.</p></article>
        </div>
        <div className="career-column">
          <h3>Education</h3>
          <article className="career-entry" data-cine-reveal><span className="career-date">2024–2028 (expected)</span><h4>B.Tech in Computer Science &amp; Engineering</h4><p className="career-company">Siliguri Institute of Technology</p><p>Currently pursuing my undergraduate degree.</p></article>
          <article className="career-entry" data-cine-reveal><span className="career-date">Completed in 2024</span><h4>Higher Secondary · Class XII</h4><p className="career-company">AIHO High School</p><p>Physics, Chemistry, Mathematics &amp; Biology (PCMB).</p><strong className="career-score">76<span>%</span></strong></article>
        </div>
      </div>
    </section>

    <DesignHandGallery/>

    <section id="contact" className="contact-v3">
      <div className="contact-top cine-section">
        <h2 data-cine-reveal>Get in <em>touch.</em></h2>
        <p>Open to internships, freelance projects and creative collaborations.</p>
      </div>
      <div className="contact-canvas">
        <div className="contact-scene" aria-hidden="true">
        <div className="contact-bigword" aria-hidden="true">CREATE<br/>TOGETHER</div>
        <Image unoptimized className="contact-avatar" src={media+"animated-portrait.webp"} alt="" width={1145} height={1374} sizes="(max-width:700px) 80vw, 45vw"/>
        <div className="contact-overlay"/>
        </div>
        <ContactForm/>
      </div>
      <footer className="cine-footer footer-v3"><div><strong>DEBANGAN<span>.</span></strong><p>Frontend developer &amp; AI builder<br/>Siliguri, India</p></div><div><span>Explore</span><a href="#hero">Home</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#about">About</a><a href="#experience">Experience &amp; Education</a><a href="/Debangan-Roy-Resume.pdf" download>Résumé</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div><div><span>Elsewhere</span><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="https://instagram.com/nah.itz_krish" target="_blank" rel="noreferrer">Instagram</a><a href={designPortfolio} target="_blank" rel="noreferrer">Designer portfolio</a></div></footer>
    </section>
  </main>
  <PortfolioChat/>
 </ExperienceMotion>;
}



