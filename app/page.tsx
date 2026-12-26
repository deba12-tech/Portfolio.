import Image from "next/image";
import { ExperienceMotion } from "@/components/editorial/ExperienceMotion";
import { CinematicNav, CinematicShowreel } from "@/components/editorial/Cinematic";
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
const designWork = [
 { name: "Ratha Yatra", slug: "rath-yatra", category: "CULTURAL CAMPAIGN / POSTER", width: 1054, height: 1492 },
 { name: "Raksha Bandhan", slug: "rakshabandhan", category: "FESTIVE CREATIVE / POSTER", width: 1080, height: 1350 },
 { name: "Farewell Party", slug: "farewell", category: "EVENT IDENTITY / POSTER", width: 1054, height: 1492 },
 { name: "Club Convener", slug: "introduction", category: "SOCIAL CAMPAIGN / INTRODUCTION", width: 1080, height: 1350 },
];
export default function Home() {
 return <ExperienceMotion>
  <a className="skip" href="#projects">Skip to projects</a><CinematicNav/>
  <main id="main" className="cinematic-site">
    <section id="hero" className="hero-sequence">
      <div className="cinema-hero">
      <div className="hero-grain" aria-hidden="true"/>
      <div className="hero-glow" aria-hidden="true"/>
      <h1 className="sr-only">Debangan Roy, Designer and Developer</h1>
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
        <div><span className="overline">CREATIVE PRACTICE</span><strong>Designer <i/> Developer <i/> AI Experiments</strong></div>
        <a href="#fusion" className="hero-scroll"><span>SCROLL TO EXPLORE</span><i aria-hidden="true"/></a>
        <div className="hero-social"><span className="overline">SOCIAL</span><strong><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><i/><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></strong></div>
      </div>
      </div>
    </section>

    <ParticleClash/>

    <CinematicShowreel/>

    <section id="about" className="immersive-about" aria-label="About Debangan">
      <div className="about-stage">
        <Image className="about-art" src={media+"creative-scene.webp"} alt="Illustrated cinematic scene of Debangan working at his creative desk" width={1672} height={941} sizes="(max-width:700px) 210vw, 100vw"/>
        <div className="about-shade" aria-hidden="true"/>
        <div className="about-content">
          <SectionLabel>About Me</SectionLabel>
          <h2>Made to <em>create.</em><br/>Built to <em>explore.</em></h2>
          <p>I&apos;m Debangan Roy, a Computer Science student, designer and creative developer. From visual identities and event campaigns to thoughtful interfaces and AI-powered tools, I bring the same curiosity to every frame and every line of code.</p>
          <div className="about-tags"><span>GRAPHIC DESIGN</span><span>CREATIVE DEVELOPMENT</span><span>UI/UX</span><span>VIDEO EDITING</span></div>
          <a className="collab-line" href="#contact">Happy to collaborate &#10022;</a>
        </div>
        <span className="about-scene-index">01 / IN MY ELEMENT</span>
      </div>
    </section>

    <section id="gallery" className="gallery-v3 cine-section">
      <SectionLabel>Gallery</SectionLabel>
      <div className="gallery-v3-title" data-cine-reveal>
        <h2>The <em>Gallery</em><br/>Showcase<span>.</span></h2>
        <p>Two sides of the same creative mind.<br/>Visual stories and digital experiences.</p>
      </div>

      <div className="gallery-category"><span>01 — VISUAL DESIGN</span><span>SELECTED PROJECTS / 2026</span></div>
      <div id="design" className="design-showcase">
        {designWork.map((work,i)=><article key={work.slug} className={"poster-project poster-"+i}>
          <a className="poster-image" href={media+"design-"+work.slug+".webp"} target="_blank" rel="noreferrer" aria-label={"View full "+work.name+" poster"} data-cine-mask>
            <span className="poster-index">0{i+1}</span>
            <Image src={media+"design-"+work.slug+".webp"} alt={work.name+" design from Debangan Roy's designer portfolio"} width={work.width} height={work.height} sizes="(max-width:700px) 90vw, (max-width:1100px) 50vw, 40vw"/>
            <span className="poster-open" aria-hidden="true">&#x2197;</span>
          </a>
          <div className="poster-meta"><div><span>{work.category}</span><h3>{work.name}</h3></div><span>0{i+1} / 04</span></div>
        </article>)}
      </div>
      <div className="design-cta"><p>More of my graphic design and visual work.</p><ArrowLink href={designPortfolio}>Explore full designer portfolio</ArrowLink></div>

      <div className="gallery-category development-category"><span>02 — DIGITAL EXPERIENCES</span><span>DESIGN / DEVELOPMENT</span></div>
      <div id="digital" className="digital-showcase">
        <article id="kodeye" className="digital-project digital-wide">
          <div className="digital-visual digital-kodeye" data-cine-mask>
            <div className="digital-number">01</div><Image src={media+"kodeye-dashboard.webp"} alt="Actual Kodeye dashboard" width={1500} height={717} sizes="90vw"/>
            <Image className="digital-detail" src={media+"kodeye-review.webp"} alt="Actual Kodeye code review screen" width={1500} height={721} sizes="35vw"/>
          </div>
          <div className="digital-info"><div><span>AI TOOL / FULL-STACK DEVELOPMENT</span><h3>Kodeye</h3><p>AI-assisted code review, issue tracking and structured reports.</p></div><ProjectLinks project={kodeye}/></div>
        </article>
        <article id="lifelink" className="digital-project">
          <div className="digital-visual digital-lifelink" data-cine-mask><div className="digital-number">02</div><div className="digital-phone-row"><Image src={media+"lifelink-settings.webp"} alt="LifeLink settings" width={394} height={755} sizes="17vw"/><Image src={media+"lifelink-dashboard.webp"} alt="LifeLink dashboard" width={418} height={730} sizes="25vw"/><Image src={media+"lifelink-popup.webp"} alt="LifeLink popup" width={469} height={644} sizes="17vw"/></div></div>
          <div className="digital-info"><div><span>BROWSER EXTENSION / PRODUCT DESIGN</span><h3>LifeLink</h3><p>Private, local-first attention insights.</p></div><ProjectLinks project={lifelink}/></div>
        </article>
        <article id="elisaa" className="digital-project">
          <div className="digital-visual digital-elisaa" data-cine-mask><div className="digital-number">03</div><Image src={media+"elisaa-hero.webp"} alt="Locally rendered Elisaa hospitality website" width={1400} height={875} sizes="45vw"/></div>
          <div className="digital-info"><div><span>HOSPITALITY / WEB DESIGN</span><h3>Elisaa</h3><p>Atmospheric digital dining concept.</p></div><ProjectLinks project={elisaa}/></div>
        </article>
      </div>
      <div className="archive-v3">{[rock,cafe].map((project,i)=><article key={project.slug}><span>0{i+4}</span><h3>{project.name}</h3><span>{i===0?"HOSPITALITY WEBSITE":"CAFE WEBSITE"}</span><ProjectLinks project={project}/></article>)}<ArrowLink href={siteConfig.github}>View all repositories</ArrowLink></div>
    </section>

    <section id="skills" className="practice-v3 cine-section">
      <div className="practice-title"><div><SectionLabel>Creative Practice</SectionLabel><h2 data-cine-reveal>Design.<br/><em>Develop.</em><br/>Create<span>.</span></h2></div><p>One multidisciplinary toolkit. Thoughtful work from the first idea to the final interaction.</p></div>
      <div className="practice-grid">
        {[["01","Graphic design","Visual identities, campaign posters, typography and social media creatives.","Photoshop / Canva / Figma"],["02","Web development","Responsive web experiences, frontend engineering and full-stack products.","React / Next.js / TypeScript"],["03","Content & motion","Visual storytelling, video editing and thoughtfully paced content.","Premiere Pro / CapCut"],["04","UI/UX & AI","Interface exploration, practical automations and human-centered digital tools.","Figma / Framer / AI tools"]].map(([n,title,desc,tools])=><article key={n} className="practice-card"><span>{n} / PRACTICE</span><div className="practice-icon" aria-hidden="true">{n==="01"?"✳":n==="02"?"↗":n==="03"?"▶":"◎"}</div><h3>{title}</h3><p>{desc}</p><span>{tools}</span></article>)}
      </div>
    </section>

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
      <div className="contact-marquee" aria-hidden="true"><span>GRAPHIC DESIGN &#10022; WEBSITES &#10022; UI/UX &#10022; CONTENT &#10022; CREATIVE DEVELOPMENT &#10022; GRAPHIC DESIGN &#10022; WEBSITES &#10022; UI/UX &#10022; CONTENT &#10022; CREATIVE DEVELOPMENT &#10022;</span></div>
      <footer className="cine-footer footer-v3"><div><strong>DEBANGAN<span>.</span></strong><p>Creative developer &amp; designer<br/>Based in India</p></div><div><span>SITEMAP</span><a href="#hero">Home</a><a href="#about">About</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div><div><span>SOCIALS</span><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="https://instagram.com/nah.itz_krish" target="_blank" rel="noreferrer">Instagram</a><a href={designPortfolio} target="_blank" rel="noreferrer">Designer portfolio</a></div><p>&copy; {new Date().getFullYear()} Debangan Roy<br/><a href="#hero">Back to top &#8593;</a></p></footer>
    </section>
  </main>
 </ExperienceMotion>;
}



