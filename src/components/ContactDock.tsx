"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

/** On narrow windows, where the header has no room for it: how to reach the person, and the CV. */
export function ContactDock() {
  const [isAtContact, setIsAtContact] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const sight = new IntersectionObserver(([entry]) => setIsAtContact(entry.isIntersecting), {
      rootMargin: "0px 0px -25% 0px",
    });
    sight.observe(contact);
    return () => sight.disconnect();
  }, []);

  return (
    <aside aria-label="Contact and CV" inert={isAtContact} data-hidden={isAtContact} className="contact-dock">
      <a href="#contact" className="dock-button bg-[#f6f5f1] text-[#121210]">
        Get in touch
      </a>
      <a href={site.cvPdf} download className="dock-button bg-white/18 text-white">
        Download CV
      </a>
    </aside>
  );
}
