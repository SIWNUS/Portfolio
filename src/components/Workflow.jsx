import { workflow } from "../data/portfolio";

export function Workflow() {
  return (
    <section id="workflow" className="pb-20 md:pb-32">
      <div className="wrap">
        <h2 className="title">{workflow.title}</h2>
        <p className="lede mt-6">{workflow.intro}</p>
        <ol className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {workflow.steps.map((step) => {
            const isAi = step.who === "AI";
            return (
              <li
                key={step.name}
                className={`rounded-xl p-6 lg:min-h-[17rem] ${isAi ? "bg-accent text-onAccent" : "border border-line"}`}
              >
                <p className={`text-base ${isAi ? "opacity-85" : "text-muted"}`}>{step.who}</p>
                <h3 className="mt-1 text-2xl tracking-tight lg:mt-14">{step.name}</h3>
                <p className={`mt-2 text-base leading-relaxed ${isAi ? "opacity-90" : "text-muted"}`}>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
