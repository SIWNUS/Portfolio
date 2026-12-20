import { migration } from "../data/portfolio";

const stateLabel = { done: "Done", now: "Happening now", next: "Next" };
const barClass = { done: "bg-accent", now: "bg-accent", next: "bg-line" };

export function Migration() {
  const { results } = migration;
  const longest = Math.max(...results.measures.flatMap((measure) => measure.times.map((time) => time.seconds)));

  return (
    <section id="migration" className="section">
      <div className="wrap">
        <h2 className="title max-w-[18ch]">{migration.title}</h2>
        <p className="lede mt-8">{migration.intro}</p>

        <ol className="mt-14 grid gap-8 md:grid-cols-3 md:gap-2">
          {migration.stages.map((stage) => (
            <li key={stage.name}>
              <div aria-hidden="true" className="relative h-1.5 overflow-hidden rounded-full bg-line">
                <div className={`h-full ${barClass[stage.state]} ${stage.state === "now" ? "w-1/2" : "w-full"}`} />
              </div>
              <h3 className="mt-5 text-xl">{stage.name}</h3>
              <p className="text-muted">{stage.note}</p>
              <p className={`mt-1 text-base font-semibold ${stage.state === "next" ? "text-muted" : "text-accent"}`}>
                {stateLabel[stage.state]}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <dl className="space-y-6">
            {[migration.before, migration.after].map((stack) => (
              <div key={stack.label}>
                <dt className="font-semibold">{stack.label}</dt>
                <dd className="text-muted">{stack.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h3>My part</h3>
            <ul className="mt-1 space-y-2 text-muted">
              {migration.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-10 rounded-2xl bg-surface p-6 md:mt-24 md:p-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight tracking-tight">{results.title}</h3>
            {results.text.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-10">
            {results.measures.map((measure) => (
              <div key={measure.name}>
                <h4 className="font-semibold">{measure.name}</h4>
                <dl className="mt-3 space-y-4">
                  {measure.times.map((time) => (
                    <div key={time.when}>
                      <dt className="flex flex-wrap items-baseline justify-between gap-x-4 text-base text-muted">
                        <span>
                          {time.when}, {time.records}
                        </span>
                        <span className="text-lg font-semibold tabular-nums text-text">{time.label}</span>
                      </dt>
                      <dd aria-hidden="true" className="mt-1.5 h-3">
                        <div
                          className={`bar h-full rounded-r ${time.when === "Now" ? "bg-accent" : "bg-muted/45"}`}
                          style={{
                            width: `${(time.seconds / longest) * 100}%`,
                            // an open end: this one never finished
                            maskImage: time.isOpen ? "linear-gradient(90deg, #000 70%, transparent)" : undefined,
                          }}
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
