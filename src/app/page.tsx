import type { Metadata } from "next";
import { Experience, Skills } from "@/components/Background";
import { BoardLayer } from "@/components/board/BoardLayer";
import { Contact } from "@/components/Contact";
import { ContactDock } from "@/components/ContactDock";
import { Intro } from "@/components/intro/Intro";
import { ProjectDialog } from "@/components/ProjectDialog";
import { Projects } from "@/components/Projects";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="home">
      <SmoothScroll />
      <SiteHeader />
      <main>
        <Intro />
        <div className="paper">
          <div className="mx-auto max-w-[120rem] space-y-32 px-5 pt-16 pb-16 md:space-y-48 md:px-10 md:pt-20">
            <Projects />
            <Experience />
            <Skills />
          </div>
        </div>
        <Contact />
      </main>
      <BoardLayer />
      <ContactDock />
      <ProjectDialog />
    </div>
  );
}
