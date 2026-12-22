'use client';

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import MobileOverview from "@/components/MobileOverview";
import ScrollSection from "@/components/ScrollSection";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const About = dynamic(() => import("@/components/About"), { ssr: true });
const Rooms = dynamic(() => import("@/components/Rooms"), { ssr: true });
const Aquapark = dynamic(() => import("@/components/Aquapark"), { ssr: true });
const Wonderland = dynamic(() => import("@/components/Wonderland"), { ssr: true });
const Restoran = dynamic(() => import("@/components/Restoran"), { ssr: true });
const Reviews = dynamic(() => import("@/components/Reviews"), { ssr: true });
const Contacts = dynamic(() => import("@/components/Contacts"), { ssr: true });

export default function Home() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    if (isDesktop && window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  }, [isDesktop]);

  return (
    <main className="w-full relative bg-stone-50">
      <Hero />

      {/* mobilnaya versiya */}
      <MobileOverview />

      {/* osnovniye sekcii na pk */}
      {isDesktop && (
        <div className="relative z-10">
          <ScrollSection variant="elevate" offsetY={48} className="relative bg-white shadow-[0_-20px_60px_rgba(30,50,92,0.06)]">
            <About />
          </ScrollSection>

          <ScrollSection variant="glide" offsetY={46} className="relative bg-stone-50">
            <Rooms />
          </ScrollSection>

          <ScrollSection variant="elevate" offsetY={50} className="relative bg-white shadow-[0_-18px_50px_rgba(0,181,213,0.05)]">
            <Aquapark />
          </ScrollSection>

          <ScrollSection variant="elevate" offsetY={50} className="relative bg-[#f8fafc] shadow-[0_-18px_50px_rgba(30,50,92,0.05)]">
            <Wonderland />
          </ScrollSection>

          <ScrollSection variant="glide" offsetY={46} className="relative bg-white">
            <Restoran />
          </ScrollSection>

          <ScrollSection variant="elevate" offsetY={44} className="relative bg-[#f8f7f4]">
            <Reviews />
          </ScrollSection>

          <ScrollSection preserveSticky className="relative">
            <Contacts />
          </ScrollSection>
        </div>
      )}
    </main>
  );
}