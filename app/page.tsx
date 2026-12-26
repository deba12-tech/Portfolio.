import Image from "next/image";
import { ExperienceMotion } from "@/components/editorial/ExperienceMotion";
import { Header, CopyEmail, DesignPlayground } from "@/components/editorial/Interactions";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";

const media = "/editorial/";
const find = (slug: string) => projects.find(project => project.slug === slug)!;
const kodeye = find("kodeye");
const lifelink = find("lifelink");
const elisaa = find("elisaa");
const rock = find("rock-inn-cafe");
const cafe = find("cafe-pal");

function Eyebrow({ number, label, end }: { number: string; label: string; end?: string }) {
  return <div className="eyebrow"><span><i/> {number} / {label}</span>{end && <span>{end}</span>}</div>;
}

function LinkArrow({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={`arrow-link ${className}`} href={href} target={href.startsWith("https://") ? "_blank" : undefined} rel={href.startsWith("https://") ? "noreferrer" : undefined}>{children}<span aria-hidden="true">↗</span></a>;
}

function ProjectLinks({ project }: { project: typeof kodeye }) {
  return <div className="project-links">{project.demoUrl && <LinkArrow href={project.demoUrl}>Visit project</LinkArrow>}<LinkArrow href={project.githubUrl}>Source code</LinkArrow></div>;
}

function ProjectMeta({ number, type, status, title, description, role, stack, project }: { number: string; type: string; status: string; title: string; description: string; role: string; stack: string; project: typeof kodeye }) {
  return <div className="project-meta">
    <div className="project-index"><span>{number} / {type}</span><span>{status}</span></div>
    <h3>{title}<span>.</span></h3>
    <p>{description}</p>
    <dl><div><dt>CONTRIBUTION</dt><dd>{role}</dd></div><div><dt>TOOLS</dt><dd>{stack}</dd></div></dl>
    <ProjectLinks project={project}/>
  </div>;
}

function JournalArtwork({ variant }: { variant: "line" | "orbit" | "paper" }) {
  return <svg className={`journal-art journal-${variant}`} viewBox="0 0 600 440" role="img" aria-label={`Original generative ${variant} visual study`}>
    {variant === "line" && <>
      <rect width="600" height="440" fill="#e9e1d5"/>
      {Array.from({length: 36},(_,i) => <path key={i} d={`M${-60+i*15} -20 Q${560-i*13} 170 ${30+i*15} 460`} fill="none" stroke="#262523" strokeWidth={i%5===0?2:0.9} opacity={.85}/>)}
      <circle cx="410" cy="170" r="80" fill="#ed5038" style={{mixBlendMode:"multiply"}}/>
    </>}
    {variant === "orbit" && <>
      <rect width="600" height="440" fill="#23211e"/>
      <circle cx="300" cy="220" r="145" stroke="#e4d9ca" strokeWidth="1" fill="none"/>
      {Array.from({length: 18},(_,i) => <ellipse key={i} cx="300" cy="220" rx="160" ry="48" transform={`rotate(${i*10} 300 220)`} stroke={i%5===0?"#f14d37":"#b8a996"} opacity={.6} strokeWidth="1.4" fill="none"/>)}
      <circle cx="300" cy="220" r="14" fill="#ee4d38"/>
    </>}
    {variant === "paper" && <>
      <rect width="600" height="440" fill="#b5aca0"/>
      {Array.from({length: 12},(_,i) => <rect key={i} x={78+i*15} y={32+i*10} width={440-i*27} height={374-i*25} transform={`rotate(${-13+i*3.4} 300 220)`} fill={i%2===0?"#e7dfd0":"#1f1d1c"} stroke="#eee5d7" strokeWidth="1"/>)}
      <path d="M231 120h142v200H231z" fill="#ee503b" transform="rotate(7 302 220)"/>
      <text x="300" y="238" textAnchor="middle" fontSize="45" fontWeight="bold" fontFamily="Arial" fill="#f3ebe0">Aa</text>
    </>}
  </svg>;
}

export default function Home() {
  return <ExperienceMotion>
    <a className="skip" href="#projects">Skip to selected work</a>
    <Header/>
    <main id="main">
      <section id="hero" className="hero dark">
        <div className="hero-top hero-enter"><span>PORTFOLIO / VOL. 01</span><span>INDEPENDENT DIGITAL PRACTICE<br/>BASED IN INDIA</span></div>
        <div className="hero-identity">
          <div className="hero-name">
            <p className="hero-kicker hero-enter"><span className="status-dot"/> DESIGNER &amp; DEVELOPER</p>
            <h1><span className="hero-line"><span>DEBANGAN</span></span><span className="hero-line hero-line-second"><span>ROY<span className="name-dot">.</span></span></span></h1>
            <div className="hero-description hero-enter"><svg className="small-cross" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 1v38M1 20h38M6.5 6.5l27 27M33.5 6.5l-27 27" stroke="currentColor" strokeWidth="2.6"/></svg><p>Designing interfaces.<br/>Building the systems behind them.</p></div>
          </div>
          <figure className="hero-portrait">
            <div className="hero-photo">
              <Image src={media+"portrait.webp"} alt="Debangan Roy, smiling in a red patterned shirt" width={1400} height={1399} sizes="(max-width: 700px) 88vw, 44vw" preload/>
              <span className="portrait-index">FIG. 01 <span>DR / IN</span></span>
              <span className="portrait-corner" aria-hidden="true"/>
            </div>
            <figcaption><span>THE PERSON BEHIND THE PIXELS.</span><span>01—01</span></figcaption>
          </figure>
        </div>
        <div className="hero-bottom hero-enter"><a href="#projects" className="scroll-indicator"><span className="down-icon" aria-hidden="true">↓</span> SCROLL TO EXPLORE</a><p>UI/UX · FRONTEND · AI EXPERIMENTS</p><a href="#contact" className="hero-contact">LET&apos;S TALK <span>↗</span></a></div>
      </section>

      <section id="projects" className="work section light">
        <Eyebrow number="01" label="Selected work" end="PRODUCTS / INTERFACES"/>
        <div className="work-intro"><h2 className="section-title" data-reveal>Made with<br/><em>intent.</em></h2><p data-reveal>A selection of independent builds and digital experiences. Each one is an opportunity to make technology feel more considered.</p><span className="work-count">[ 01—05 ]</span></div>
        <article className="project kodeye-project">
          <div className="kodeye-visual project-visual" data-mask>
            <div className="visual-top"><span>PRODUCT FILE / K01</span><span>AI-ASSISTED REVIEW</span></div>
            <div className="browser-shot kodeye-main" data-parallax>
              <div className="browser-bar"><span className="browser-dots"><i/><i/><i/></span><span>kodeye-ai-code-reviewer.vercel.app</span><span>↗</span></div>
              <Image src={media+"kodeye-dashboard.webp"} alt="Kodeye's actual dashboard from the project repository" width={1500} height={717} sizes="(max-width: 760px) 90vw, 75vw" className="project-image"/>
            </div>
            <div className="kodeye-detail" data-parallax><Image src={media+"kodeye-review.webp"} alt="Actual Kodeye code review interface" width={1500} height={721} sizes="(max-width: 760px) 55vw, 32vw" className="project-image"/></div>
            <div className="visual-bottom"><span>REPOSITORY SCREENSHOTS</span><span>01 / 05</span></div>
          </div>
          <ProjectMeta number="01" type="AI product" status="MVP" title="Kodeye" description="An AI-assisted code review and issue-tracking platform. From a pasted snippet or GitHub file to structured findings, persistent reports, PDF export and issue creation." role="Full-stack product build & interface" stack="React · TypeScript · FastAPI · SQLite · GitHub API" project={kodeye}/>
        </article>
        <article className="project life-project">
          <ProjectMeta number="02" type="Browser extension" status="SOURCE AVAILABLE" title="LifeLink" description="A local-first Chrome new-tab experience that transforms active browser time into attention insights, focus scores and a printable Internet Receipt. The core tracking data stays on the device." role="Extension architecture & interface" stack="React · TypeScript · Vite · Chrome APIs · Recharts" project={lifelink}/>
          <div className="life-visual project-visual" data-mask>
            <div className="visual-top"><span>PRODUCT FILE / L02</span><span>ATTENTION INTELLIGENCE</span></div>
            <div className="life-settings" data-parallax><Image src={media+"lifelink-settings.webp"} alt="Actual LifeLink extension settings screenshot" width={394} height={755} sizes="(max-width: 760px) 23vw, 14vw" className="project-image"/></div><div className="life-screen" data-parallax><Image src={media+"lifelink-dashboard.webp"} alt="Actual LifeLink new tab dashboard screenshot" width={418} height={730} sizes="(max-width: 760px) 40vw, 23vw" className="project-image"/></div>
            <div className="life-popup" data-parallax><Image src={media+"lifelink-popup.webp"} alt="Actual LifeLink browser extension popup" width={469} height={644} sizes="(max-width: 760px) 25vw, 15vw" className="project-image"/></div>
            <div className="visual-bottom"><span>REPOSITORY SCREENSHOTS</span><span>02 / 05</span></div>
          </div>
        </article>

        <article className="project hospitality-project">
          <div className="hospitality-visual" data-mask>
            <span className="hospitality-art-label">WEB CONCEPT / H03<br/>HOSPITALITY</span>
            <div className="hospitality-frame" data-parallax><Image src={media+"elisaa-hero.webp"} alt="Elisaa website hero frame captured from the locally running source project" width={1400} height={875} sizes="(max-width: 760px) 85vw, 51vw"/></div>
            <span className="hospitality-footer">LOCALLY RENDERED HERO FRAME / 03</span>
          </div>
          <ProjectMeta number="03" type="Hospitality website" status="SOURCE AVAILABLE" title="Elisaa" description="A cinematic restaurant website concept with menus, dining imagery, reels and clear reservation links. A responsive Next.js build exploring how a physical space can translate into a digital experience." role="Frontend implementation & visual presentation" stack="Next.js · TypeScript · Framer Motion · Tailwind" project={elisaa}/>
        </article>
        <div className="archive">
          <Eyebrow number="04—05" label="More work" end="HOSPITALITY EXPLORATIONS"/>
          <div className="archive-row"><div className="archive-num">04</div><div><h3>Rock Inn Cafe</h3><p>Atmospheric diner website concept · React, TypeScript, Vite</p></div><div className="archive-links"><LinkArrow href={rock.demoUrl!}>Live</LinkArrow><LinkArrow href={rock.githubUrl}>Code</LinkArrow></div></div>
          <div className="archive-row"><div className="archive-num">05</div><div><h3>Cafe Pal</h3><p>Cafe website with menu, gallery and booking interface · React, TypeScript, Vite</p></div><div className="archive-links"><LinkArrow href={cafe.demoUrl!}>Live</LinkArrow><LinkArrow href={cafe.githubUrl}>Code</LinkArrow></div></div>
          <LinkArrow href={siteConfig.github} className="archive-all">Explore all repositories</LinkArrow>
        </div>
      </section>

      <section id="skills" className="dark skill-section">
        <div className="section story">
          <div className="story-inner">
            <Eyebrow number="02" label="Creative development" end="A WAY OF WORKING"/>
            <div className="story-layout">
              <div className="story-copy">
                <h2 className="section-title">Ideas in.<br/><em>Code out.</em></h2>
                <p>I’m interested in the space between a design and a working system. I build interfaces, explore AI-assisted workflows and experiment with how a digital experience responds to people.</p>
                <div className="story-list"><span>01 / FRONTEND ENGINEERING</span><span>02 / UI IMPLEMENTATION</span><span>03 / AI EXPERIMENTS</span></div>
              </div>
              <div className="story-art" aria-label="Original illustration of design layers translating into code">
                <div className="story-gridlines"/>
                <div className="story-card story-card--one"><span>01 / COMPOSITION</span><div className="story-cross">+</div><div className="story-card-type">DESIGN<br/><em>as system.</em></div></div>
                <div className="story-card story-card--two"><span>02 / INTERACTION</span><div className="story-orbit"><i/><i/><i/></div><span>RESPONSIVE · INTENTIONAL</span></div>
                <div className="story-code"><span>03 / IMPLEMENTATION</span><code>&lt;Experience /&gt;<br/><b>const</b> detail = intention;<br/>render(detail);</code></div>
              </div>
            </div>
            <div className="technical-strip"><span>REACT</span><span>TYPESCRIPT</span><span>NEXT.JS</span><span>PYTHON / FASTAPI</span><span>GSAP</span><span>GIT</span></div>
          </div>
        </div>
      </section>

      <section id="experience" className="section light design-section">
        <Eyebrow number="03" label="Design thinking" end="FORM / FUNCTION"/>
        <div className="design-layout">
          <div><h2 className="section-title" data-reveal>Good design<br/>is <em>a system.</em></h2><p>Typography, composition, rhythm and feedback are not decoration. They shape how a person understands and uses a product.</p><p>This interactive study is an original demonstration of the connection between visual decisions and implementation. Switch the layers to see how the same composition changes.</p><span className="annotation">PLAY WITH THE STUDY ↘</span></div>
          <DesignPlayground/>
        </div>
      </section>

      <section id="about" className="about section dark">
        <Eyebrow number="04" label="About the designer" end="INDIA / INDEPENDENT PRACTICE"/>
        <div className="about-layout">
          <figure className="about-portrait" data-mask><div className="about-image"><Image src={media+"portrait.webp"} alt="Debangan Roy, personal portrait" width={1400} height={1399} sizes="(max-width: 760px) 90vw, 36vw"/></div><figcaption>DEBANGAN ROY · PERSONAL PORTRAIT <span>FIG. 02</span></figcaption></figure>
          <div className="about-copy"><h2 className="section-title" data-reveal>I like making<br/>things <em>feel right.</em></h2><p>I’m Debangan, a Computer Science student working across frontend development and visual design. I enjoy solving problems with code and refining the details that make digital products easier to use.</p><p>My projects span AI tooling, browser experiences and website concepts. Away from the screen, I’m drawn to photography and the way framing, light and composition tell a story.</p><LinkArrow href={siteConfig.linkedin}>More about me on LinkedIn</LinkArrow></div>
        </div>
      </section>

      <section id="journal" className="section journal light">
        <Eyebrow number="05" label="Visual journal" end="STUDIES / NOT PHOTOGRAPHY"/>
        <div className="journal-intro"><h2 className="section-title" data-reveal>Looking<br/><em>closer.</em></h2><p>Three original graphic experiments in rhythm, depth and typography. A small space for visual curiosity.</p></div>
        <div className="journal-grid">
          {([{variant:"line", name:"Rhythm / repetition"},{variant:"orbit",name:"Depth / orbit"},{variant:"paper",name:"Type / composition"}] as const).map((item, index)=><figure key={item.variant} className={`journal-frame journal-frame-${index+1}`} data-mask><JournalArtwork variant={item.variant}/><figcaption><span>STUDY 0{index+1}</span><span>{item.name}</span></figcaption></figure>)}
        </div>
      </section>

      <section id="contact" className="contact section dark">
        <Eyebrow number="06" label="Contact" end="OPEN TO INTERNSHIPS / COLLABORATION"/>
        <div className="contact-layout"><div className="contact-type" data-reveal><p>HAVE SOMETHING IN MIND?</p><h2>Let&apos;s<br/><em>make it.</em><svg className="contact-arrow" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><path d="M8 56 56 8M15 8h41v41" stroke="currentColor" strokeWidth="6" fill="none"/></svg></h2></div><div className="contact-action"><p>I’m open to interesting projects, internships and conversations about design and development.</p><a className="email-address" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><CopyEmail/><LinkArrow href={siteConfig.github}>GitHub</LinkArrow><LinkArrow href={siteConfig.linkedin}>LinkedIn</LinkArrow></div></div>
        <footer className="footer"><div><span className="footer-mark">D<span>/</span>R</span><p>DESIGNED WITH PURPOSE.<br/>BUILT WITH CARE.</p></div><p>© {new Date().getFullYear()} DEBANGAN ROY</p><a href="#hero">BACK TO TOP ↑</a></footer>
      </section>
    </main>
  </ExperienceMotion>;
}
