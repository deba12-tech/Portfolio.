"use client";

import { useCallback, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/background/AmbientBackground";
import { Preloader } from "@/components/preloader/Preloader";

export function HomeClient() {
  const [heroReady, setHeroReady] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      <AmbientBackground />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <Hero ready={heroReady} />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
