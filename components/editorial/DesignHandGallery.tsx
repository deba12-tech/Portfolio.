"use client";

import { useEffect, useRef, useState } from "react";
import { CardHandGallery, type FanCardItem } from "@/components/ui/card-hand-gallery";

const cards: FanCardItem[] = [
  {id:"rath-yatra", src:"/editorial/design-rath-yatra.webp", title:"Ratha Yatra", description:"A cultural festival poster exploring layered imagery, heritage and editorial typography."},
  {id:"rakshabandhan", src:"/editorial/design-rakshabandhan.webp", title:"Raksha Bandhan", description:"A festive social creative built around warm crimson, clean typography and meaningful visual details."},
  {id:"farewell", src:"/editorial/design-farewell.webp", title:"Farewell Party", description:"A cinematic event poster with a photographic collage and cream, red and dark tones."},
  {id:"introduction", src:"/editorial/design-introduction.webp", title:"Club Convener", description:"A social introduction design with expressive portrait framing and strong visual hierarchy."},
];

export function DesignHandGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const handle = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (Number.isInteger(index) && index >= 0 && index < cards.length) setActive(index);
    };
    section.addEventListener("card-hand-scroll",handle);
    return () => section.removeEventListener("card-hand-scroll",handle);
  }, []);
  const select = (i: number) => setActive((i + cards.length) % cards.length);
  return <section id="gallery" className="design-hand-section" ref={sectionRef} data-card-count={cards.length} aria-label="Selected visual design gallery">
    <div id="design" className="design-hand-anchor"/>
    <div className="design-hand-stage">
      <div className="hand-gallery-heading">
        <p className="cine-label"><span>✦</span> SELECTED VISUAL DESIGN <span>✦</span></p>
        <h2>Creative <em>Gallery</em><span>.</span></h2>
        <p>Original design work. Scroll through the cards or select one to explore.</p>
      </div>
      <CardHandGallery cards={cards} activeId={cards[active].id} cardWidth={270} onSelect={card => select(cards.findIndex(c=>c.id===card.id))}/>
      <div className="hand-gallery-controls">
        <div className="hand-controls-nav" aria-label="Choose a design">
          <button type="button" aria-label="Previous design" onClick={()=>select(active-1)}>←</button>
          {cards.map((card,i)=><button key={card.id} type="button" aria-label={"Select "+card.title} aria-pressed={active===i} className="hand-dot" onClick={()=>select(i)}>{String(i+1).padStart(2,"0")}</button>)}
          <button type="button" aria-label="Next design" onClick={()=>select(active+1)}>→</button>
        </div>
        <div className="hand-gallery-links"><a href={cards[active].src} target="_blank" rel="noreferrer">View full artwork ↗</a><a href="https://technical-birthday-547990.framer.app/" target="_blank" rel="noreferrer">Full designer portfolio ↗</a></div>
      </div>
      <div className="hand-scroll-meter" aria-hidden="true"><i/></div>
    </div>
  </section>;
}
