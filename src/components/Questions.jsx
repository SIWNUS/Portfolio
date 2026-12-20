import { questions, quickAnswers, sources } from "../data/portfolio";

export function Questions() {
  return (
    <section id="questions" className="section">
      <div className="wrap">
        <h2 className="title">{quickAnswers.title}</h2>
        <p className="lede mt-6">{quickAnswers.note}</p>
        <dl className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
          {questions.map((item) => (
            <div key={item.question}>
              <dt className="text-xl font-semibold">{item.question}</dt>
              <dd className="mt-3 text-muted">
                {item.answer.map((part) => (
                  <span key={part.text}>
                    {part.text}
                    <a
                      href={sources[part.source].href}
                      className="cite"
                      aria-label={`Source ${part.source}: ${sources[part.source].label}`}
                    >
                      {part.source}
                    </a>{" "}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
