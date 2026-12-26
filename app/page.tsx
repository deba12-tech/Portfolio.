import Image from "next/image";
import { ExperienceMotion } from "@/components/editorial/ExperienceMotion";
import { CinematicNav, CinematicShowreel } from "@/components/editorial/Cinematic";
import { CopyEmail, DesignPlayground } from "@/components/editorial/Interactions";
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
function JournalArtwork({ variant }: { variant: "line" | "orbit" | "paper" }) {
  return <svg viewBox="0 0 600 440" role="img" aria-label={`Original generative ${variant} graphic study`}>
    {variant === "line" && <><rect width="600" height="440" fill="#e5d8c8"/>{Array.from({length: 36},(_,i) => <path key={i} d={`M${-60+i*15} -20 Q${560-i*13} 170 ${30+i*15} 460`} fill="none" stroke="#161415" strokeWidth={i%5===0?2:0.9} opacity={.85}/>)}<circle cx="410" cy="170" r="80" fill="#eb2439" style={{mixBlendMode:"multiply"}}/></>}
    {variant === "orbit" && <><rect width="600" height="440" fill="#141516"/><circle cx="300" cy="220" r="145" stroke="#e4d9ca" strokeWidth="1" fill="none"/>{Array.from({length:18},(_,i)=><ellipse key={i} cx="300" cy="220" rx="160" ry="48" transform={`rotate(${i*10} 300 220)`} stroke={i%5===0?"#f12e45":"#b8a996"} opacity={.6} strokeWidth="1.4" fill="none"/>)}<circle cx="300" cy="220" r="14" fill="#e6243c"/></>}
    {variant === "paper" && <><rect width="600" height="440" fill="#191719"/>{Array.from({length:12},(_,i)=><rect key={i} x={78+i*15} y={32+i*10} width={440-i*27} height={374-i*25} transform={`rotate(${-13+i*3.4} 300 220)`} fill={i%2===0?"#e7dfd0":"#2b2020"} stroke="#eee5d7" strokeWidth="1"/>)}<path d="M231 120h142v200H231z" fill="#ec2038" transform="rotate(7 302 220)"/><text x="300" y="238" textAnchor="middle" fontSize="45" fontWeight="bold" fontFamily="Arial" fill="#f3ebe0">Aa</text></>}
  </svg>;
}
export default function Home() {
 return <ExperienceMotion>
  <a className="skip" href="#projects">Skip to projects</a><CinematicNav/>
  <main id="main" className="cinematic-site">
    <section id="hero" className="cinema-hero">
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
      <div className="hero-foot">
        <div><span className="overline">CREATIVE PRACTICE</span><strong>Designer <i/> Developer <i/> AI Experiments</strong></div>
        <a href="#projects" className="hero-scroll"><span>SCROLL TO EXPLORE</span><i aria-hidden="true"/></a>
        <div className="hero-social"><span className="overline">SOCIAL</span><strong><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><i/><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></strong></div>
      </div>
    </section>

    <CinematicShowreel/>

    <section id="cinematic-story" className="scene-sequence" aria-label="Scroll-driven creative process illustration">
      <div className="scene-stage">
        <Image className="scene-art" src={media+"creative-scene.webp"} alt="Original illustrated cinematic scene of Debangan working at his creative desk" width={1672} height={941} sizes="100vw"/>
        <div className="scene-shade" aria-hidden="true"/>
        <div className="scene-caption">
          <div className="scene-text scene-text-one"><span className="overline">FROM IMAGINATION</span><strong>Ideas<span>.</span></strong></div>
          <div className="scene-text scene-text-two"><span className="overline">TO INTERACTION</span><strong>Built<span>.</span></strong></div>
        </div>
        <div className="scene-scroll"><span>SCROLL TO PLAY</span><i aria-hidden="true"/></div>
      </div>
    </section>

    <section id="about" className="cine-about cine-section">
      <SectionLabel>About Me</SectionLabel>
      <h2 data-cine-reveal>Design is how I <em>think.</em><br/>Code is how I <em>create.</em></h2>
      <p data-cine-reveal>I&apos;m Debangan Roy, a Computer Science student and independent creative developer. I work at the intersection of frontend engineering, digital product design and AI, building experiences that feel as considered as they function.</p>
      <div className="about-tags"><span>CREATIVE DEVELOPMENT</span><span>UI/UX DESIGN</span><span>FRONTEND</span><span>AI EXPERIMENTS</span></div>
      <a className="collab-line" href="#contact"><span>Available to collaborate</span> &#10022;</a>
    </section>

    <section id="gallery" className="cine-gallery cine-section">
      <SectionLabel>Gallery</SectionLabel>
      <div className="gallery-heading" data-cine-reveal><h2>The <em>Project</em><br/>Showcase</h2><p>Real products, carefully built interfaces and independent explorations.</p></div>

      <article id="kodeye" className="cine-project">
        <div className="cine-project-heading"><div className="project-id">01 <span>AI Tool / MVP</span></div><h3>Kodeye</h3><ProjectLinks project={kodeye}/></div>
        <p>AI-assisted code review, structured findings, persistent reports and GitHub issue tracking. Full-stack product development and interface design.</p>
        <div className="gallery-frame gallery-kodeye" data-cine-mask><div className="frame-caption"><span>AI CODE REVIEW PLATFORM</span><span>01 / PROJECT VIEW</span></div><Image src={media+"kodeye-dashboard.webp"} alt="Actual Kodeye dashboard screenshot" width={1500} height={717} sizes="90vw"/><Image className="detail-overlay" src={media+"kodeye-review.webp"} alt="Actual code review screen" width={1500} height={721} sizes="38vw"/></div>
        <div className="tech-row">React &#8226; TypeScript &#8226; FastAPI &#8226; SQLite &#8226; GitHub API</div>
      </article>
      <article id="lifelink" className="cine-project">
        <div className="cine-project-heading"><div className="project-id">02 <span>Browser Extension</span></div><h3>LifeLink</h3><ProjectLinks project={lifelink}/></div>
        <p>A privacy-first browser extension for attention insights, focus metrics and an Internet Receipt. All core tracking stays on the device.</p>
        <div className="gallery-frame gallery-life" data-cine-mask><div className="frame-caption"><span>LOCAL FIRST / ATTENTION INTELLIGENCE</span><span>02 / PROJECT VIEW</span></div><div className="life-trio"><Image src={media+"lifelink-settings.webp"} alt="LifeLink settings screenshot" width={394} height={755} sizes="22vw"/><Image src={media+"lifelink-dashboard.webp"} alt="LifeLink dashboard screenshot" width={418} height={730} sizes="26vw"/><Image src={media+"lifelink-popup.webp"} alt="LifeLink popup screenshot" width={469} height={644} sizes="22vw"/></div></div>
        <div className="tech-row">React &#8226; TypeScript &#8226; Vite &#8226; Chrome APIs &#8226; Recharts</div>
      </article>
      <article id="elisaa" className="cine-project">
        <div className="cine-project-heading"><div className="project-id">03 <span>Hospitality / Web Design</span></div><h3>Elisaa</h3><ProjectLinks project={elisaa}/></div>
        <p>A cinematic restaurant website concept with digital menus, immersive imagery and clear reservation paths.</p>
        <div className="gallery-frame gallery-elisaa" data-cine-mask><div className="frame-caption"><span>DIGITAL DINING EXPERIENCE</span><span>03 / LOCAL BUILD FRAME</span></div><Image src={media+"elisaa-hero.webp"} alt="Locally rendered Elisaa website hero" width={1400} height={875} sizes="90vw"/></div>
        <div className="tech-row">Next.js &#8226; TypeScript &#8226; Framer Motion &#8226; Tailwind CSS</div>
      </article>
      <div className="archive-cine">
        <SectionLabel>Further Explorations</SectionLabel>
        {[rock,cafe].map((project,i)=><article className="archive-cine-row" key={project.slug}><span className="project-id">0{i+4}</span><div><h3>{project.name}</h3><p>{i===0?"Atmospheric diner website concept":"Cafe website with menus, gallery and booking"}</p></div><ProjectLinks project={project}/></article>)}
        <ArrowLink href={siteConfig.github}>All repositories</ArrowLink>
      </div>
    </section>

    <section id="skills" className="cine-development cine-section">
      <SectionLabel>Creative Development</SectionLabel>
      <div className="development-grid"><div data-cine-reveal><h2>From <em>form</em><br/>to function.</h2><p>I care about the details that sit between a visual concept and a working experience: type, spacing, motion, feedback and the code that makes them real.</p><div className="about-tags"><span>REACT</span><span>TYPESCRIPT</span><span>NEXT.JS</span><span>FASTAPI</span><span>GSAP</span></div></div><DesignPlayground/></div>
    </section>

    <section id="journal" className="cine-journal cine-section">
      <SectionLabel>Visual Journal</SectionLabel><h2 data-cine-reveal>Creative <em>experiments.</em></h2><p>Original graphic studies in composition, rhythm and depth.</p>
      <div className="cine-journal-grid">{(["line","orbit","paper"] as const).map((v,i)=><figure key={v} data-cine-mask><JournalArtwork variant={v}/><figcaption>STUDY 0{i+1} <span>{["Rhythm","Orbit","Composition"][i]}</span></figcaption></figure>)}</div>
    </section>

    <section id="contact" className="cine-contact cine-section">
      <SectionLabel>Connect</SectionLabel><h2 data-cine-reveal>Let&apos;s make<br/><em>something.</em></h2>
      <p>Open to internships, creative collaborations and interesting conversations about design and code.</p>
      <div className="contact-card"><Image src={media+"animated-portrait.png"} alt="" width={1145} height={1374} sizes="(max-width:700px) 40vw, 18vw"/><div><span className="available-dot"/> AVAILABLE FOR WORK<h3>Have a project<br/>in mind?</h3><ArrowLink href={`mailto:${siteConfig.email}`}>Let&apos;s talk</ArrowLink><CopyEmail/></div></div>
      <div className="contact-marquee" aria-hidden="true"><span>DESIGN &#10022; CODE &#10022; BUILD &#10022; EXPLORE &#10022; CREATE &#10022; DESIGN &#10022; CODE &#10022; BUILD &#10022; EXPLORE &#10022; CREATE &#10022;</span></div>
      <div className="cine-footer"><div><strong>DEBANGAN<span>.</span></strong><p>Creative developer &amp; designer<br/>Based in India</p></div><div><span>SITEMAP</span><a href="#hero">Home</a><a href="#about">About</a><a href="#projects">Work</a><a href="#contact">Contact</a></div><div><span>SOCIAL</span><a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a><a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${siteConfig.email}`}>Email</a></div><p>&copy; {new Date().getFullYear()} Debangan Roy</p></div>
    </section>
  </main>
 </ExperienceMotion>;
}
