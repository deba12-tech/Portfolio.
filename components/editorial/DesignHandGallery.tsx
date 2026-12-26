"use client";

import { useEffect, useRef, useState } from "react";
import { CardHandGallery, type FanCardItem } from "@/components/ui/card-hand-gallery";

const cards: FanCardItem[] = [
  {id:"raksha-bond", src:"/editorial/design-raksha-bond.webp", title:"Bonds Worth Capturing", description:"Raksha Bandhan poster for SIT Photography Club, with expressive typography and an aperture-inspired rakhi."},
  {id:"mailee-snack-mood", src:"/editorial/design-mailee-snack-mood.webp", title:"What’s Your Snack Mood?", description:"MAILEE social campaign featuring two contrasting snack cravings and a warm, food-focused composition."},
  {id:"mailee-perfect-crunch", src:"/editorial/design-mailee-perfect-crunch.webp", title:"The Art of a Perfect Crunch", description:"MAILEE product advertisement pairing bold typography with breaded onion rings and packaging."},
  {id:"mailee-bijoya", src:"/editorial/design-mailee-bijoya.webp", title:"Shubho Bijoya", description:"Bengali festive campaign for MAILEE, combining traditional textures, product photography and warm typography."},
  {id:"rath-yatra", src:"/editorial/design-rath-yatra.webp", title:"Ratha Yatra", description:"Festival poster for Ratha Yatra, combining traditional imagery and expressive typography."},
  {id:"rakshabandhan", src:"/editorial/design-rakshabandhan.webp", title:"Raksha Bandhan", description:"Social media design for Raksha Bandhan, with a warm red palette and a simple celebratory composition."},
  {id:"farewell", src:"/editorial/design-farewell.webp", title:"Farewell Party", description:"Farewell event poster built around photography, a film-strip collage and warm, nostalgic colors."},
  {id:"introduction", src:"/editorial/design-introduction.webp", title:"Club Convener", description:"A club convener introduction poster featuring a portrait and bold blue typography."},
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
  return <section id="gallery" className="design-hand-section" ref={sectionRef} data-card-count={cards.length} data-active-design={cards[active].id} aria-label="Selected visual design gallery">
    <div id="design" className="design-hand-anchor"/>
    <div className="design-hand-stage">
      <div className="hand-gallery-heading">
        <h2>Design <em>work.</em></h2>
        <p>A few of my posters and social media designs. Scroll or select a card to view it.</p>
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
