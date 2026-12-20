import { useState } from "react";
import { konvo } from "../data/portfolio";
import { trackEvent } from "../utils/analytics";

export function Konvo() {
  // A desktop screenshot is unreadable on a phone, so start with the phone one there.
  const [screenId, setScreenId] = useState(() =>
    window.matchMedia("(max-width: 639px)").matches ? "mobile" : konvo.screens[0].id,
  );
  const screen = konvo.screens.find((item) => item.id === screenId);
  const isTall = screen.height > screen.width;

  return (
    <section id="konvo" className="section bg-band text-white">
      <div className="wrap">
        <h2 className="title max-w-[18ch]">{konvo.title}</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <p className="lede !text-white/80">{konvo.intro}</p>
          <dl className="space-y-4 text-white/80">
            <div>
              <dt className="font-semibold text-white">My part</dt>
              <dd>{konvo.mine}</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">AI's part</dt>
              <dd>{konvo.ai}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-14 flex flex-wrap gap-x-7" role="group" aria-label="Konvo screens">
          {konvo.screens.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setScreenId(item.id)}
              aria-pressed={item.id === screenId}
              className="tab"
            >
              {item.label}
            </button>
          ))}
        </div>
        <figure className="mt-5">
          <a
            href={screen.src}
            target="_blank"
            rel="noreferrer"
            className={`flex justify-center overflow-hidden rounded-xl ${
              isTall ? "bg-black/20 px-4 py-8 sm:aspect-[16/10]" : ""
            }`}
          >
            <img
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              loading="lazy"
              className={
                isTall
                  ? "h-auto w-full max-w-[20rem] rounded-2xl sm:h-full sm:w-auto"
                  : "h-auto w-full"
              }
            />
          </a>
          <figcaption className="mt-4 text-base text-white/75">{screen.caption}</figcaption>
        </figure>

        <ul className="mt-16 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {konvo.features.map((feature) => (
            <li key={feature.title}>
              <h3 className="text-xl">{feature.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/75">{feature.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-14 max-w-[60ch] text-white/75">
          Built with {konvo.stack.slice(0, -1).join(", ")} and {konvo.stack.at(-1)}. {konvo.note}
        </p>
        <a
          href={konvo.repo}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("Konvo Code Click")}
          className="btn mt-6 border border-white/40 hover:border-white"
        >
          View the code on GitHub
        </a>
      </div>
    </section>
  );
}
