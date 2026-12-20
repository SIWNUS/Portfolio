import { useState } from "react";
import { contact, profile } from "../data/portfolio";
import { trackEvent } from "../utils/analytics";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked. The address is on screen to copy by hand.
    }
  };

  return (
    <section id="contact" className="bg-band pb-10 pt-20 text-white md:pt-32">
      <div className="wrap">
        <h2 className="title">{contact.title}</h2>
        <p className="lede mt-6 !text-white/80">{contact.text}</p>
        <a
          href={`mailto:${profile.email}`}
          onClick={() => trackEvent("Contact Click")}
          className="mt-12 inline-block break-all text-[clamp(1.3rem,3.6vw,2.9rem)] font-semibold leading-tight tracking-tight underline decoration-white/40 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-white"
        >
          {profile.email}
        </a>
        <div className="mt-8">
          <button type="button" onClick={copyEmail} className="btn border border-white/40 hover:border-white">
            <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
          </button>
        </div>
        <footer className="mt-24 flex flex-wrap justify-between gap-x-10 gap-y-3 text-base text-white/75">
          <p>{profile.name}, Coimbatore, India</p>
          <ul className="flex gap-7">
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("LinkedIn Click")}
                className="underline underline-offset-4 hover:text-white"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("GitHub Click")}
                className="underline underline-offset-4 hover:text-white"
              >
                GitHub
              </a>
            </li>
          </ul>
        </footer>
      </div>
    </section>
  );
}
