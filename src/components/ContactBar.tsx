"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const icons = {
  github:
    "M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.3-3.2c-.2-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.3 3.2c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z",
  linkedin:
    "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13.1H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z",
  email: "M2.5 4h19A1.5 1.5 0 0 1 23 5.5v.6l-11 6.7L1 6.1v-.6A1.5 1.5 0 0 1 2.5 4zM1 8.4l11 6.7 11-6.7v10.1a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 1 18.5z",
  copied: "M9.2 19.4 2 12.2l2.5-2.5 4.7 4.7L19.5 4.1 22 6.6z",
  whatsapp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden className="shrink-0">
      <path d={icons[name]} />
    </svg>
  );
}

const newTab = { target: "_blank", rel: "noopener noreferrer" };

/** Opens the mail program and copies the address too: many computers have no mail program, and then nothing would happen. */
export function EmailButton({ hasLabel }: { hasLabel: boolean }) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const over = setTimeout(() => setIsCopied(false), 2500);
    return () => clearTimeout(over);
  }, [isCopied]);

  const copy = () => {
    navigator.clipboard?.writeText(site.email).then(
      () => setIsCopied(true),
      () => {},
    );
  };

  return (
    <a href={`mailto:${site.email}`} onClick={copy} title={site.email} aria-label={`Email ${site.email}`} className="contact-button">
      <Icon name={isCopied ? "copied" : "email"} />
      {hasLabel && <span className="hidden lg:inline">Email</span>}
      <span role="status" className={isCopied ? "contact-copied" : "sr-only"}>
        {isCopied ? "Address copied" : ""}
      </span>
    </a>
  );
}

export function WhatsAppButton({ hasLabel }: { hasLabel: boolean }) {
  return (
    <a href={site.social.whatsapp} {...newTab} aria-label="WhatsApp" title="WhatsApp" className="contact-button contact-button-main">
      <Icon name="whatsapp" />
      {hasLabel && <span className="max-[21.5rem]:hidden">WhatsApp</span>}
    </a>
  );
}

/** Every way to reach the person, always in sight: at the top right, and within reach of the thumb on narrow windows. */
export function ContactBar() {
  const [isAtForm, setIsAtForm] = useState(false);

  useEffect(() => {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const sight = new IntersectionObserver(([entry]) => setIsAtForm(entry.isIntersecting), {
      rootMargin: "0px 0px -12% 0px",
    });
    sight.observe(form);
    return () => sight.disconnect();
  }, []);

  return (
    <aside aria-label="Contact and CV" data-at-form={isAtForm} className="bar contact-bar">
      <a href={site.social.github} {...newTab} aria-label="GitHub" title="GitHub" className="contact-button">
        <Icon name="github" />
      </a>
      <a href={site.social.linkedin} {...newTab} aria-label="LinkedIn" title="LinkedIn" className="contact-button">
        <Icon name="linkedin" />
      </a>
      <a href={site.cvPdf} download aria-label="Download CV" className="contact-button">
        <span>
          <span className="hidden lg:inline">Download </span>CV
        </span>
      </a>
      <EmailButton hasLabel />
      <WhatsAppButton hasLabel />
    </aside>
  );
}
