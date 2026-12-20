import { hero, profile } from "../data/portfolio";
import { trackEvent } from "../utils/analytics";
import { CitationCheck } from "./CitationCheck";

export function Hero() {
  return (
    <section id="top" className="pb-20 pt-12 md:pb-28 md:pt-20">
      <div className="wrap">
        <h1 className="text-[clamp(2.5rem,5.5vw,4.9rem)] leading-[1.03]">
          <span className="block">{hero.headline[0]}</span>
          <span className="block">{hero.headline[1]}</span>
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="lede">{hero.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              onClick={() => trackEvent("Contact Click")}
              className="btn btn-solid"
            >
              Email me
            </a>
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              onClick={() => trackEvent("Resume Download")}
              className="btn btn-quiet"
            >
              Download resume
            </a>
          </div>
        </div>

        <CitationCheck />
      </div>
    </section>
  );
}
