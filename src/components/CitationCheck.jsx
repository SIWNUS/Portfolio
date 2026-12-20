import { useState } from "react";
import { citationCheck } from "../data/portfolio";

// The same rule Konvo applies on its server: keep a citation only if it points at a message
// the model was actually given. The reply and messages here are samples, nothing is generated.
const given = new Set(citationCheck.messages.map((message) => message.id));
const kept = [...new Set(citationCheck.reply.map((part) => part.cites).filter((id) => given.has(id)))];

export function CitationCheck() {
  const [isChecked, setIsChecked] = useState(false);
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="mt-14 overflow-hidden rounded-2xl bg-surface md:mt-20">
      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col p-6 md:p-10">
          <h2 className="text-base font-semibold !tracking-normal" style={{ fontStretch: "100%" }}>
            {citationCheck.question}
          </h2>
          <p className="mt-5 text-[clamp(1.3rem,2.1vw,1.75rem)] font-medium leading-[1.5]">
            {citationCheck.reply.map((part) => {
              const isReal = given.has(part.cites);
              return (
                <span key={part.cites}>
                  <span className={isChecked && !isReal ? "unsourced" : ""}>{part.text}</span>
                  {!isChecked && <span className="cite cite-raw">#{part.cites}</span>}
                  {isChecked && isReal && (
                    <button
                      type="button"
                      className="cite"
                      aria-label={`Source ${kept.indexOf(part.cites) + 1}, show the message`}
                      onMouseEnter={() => setActiveId(part.cites)}
                      onMouseLeave={() => setActiveId(null)}
                      onFocus={() => setActiveId(part.cites)}
                      onBlur={() => setActiveId(null)}
                    >
                      {kept.indexOf(part.cites) + 1}
                    </button>
                  )}{" "}
                </span>
              );
            })}
          </p>

          <div className="mt-auto pt-8">
            <button
              type="button"
              className={`btn ${isChecked ? "btn-quiet" : "btn-solid"}`}
              onClick={() => setIsChecked((value) => !value)}
            >
              {isChecked ? "Show the raw reply" : "Check the sources"}
            </button>
            <p className="mt-4 min-h-[5rem] max-w-[34rem] text-base leading-relaxed text-muted sm:min-h-[3.5rem]" aria-live="polite">
              {isChecked ? citationCheck.after : citationCheck.before}
            </p>
          </div>
        </div>

        <div className="border-t border-line p-6 md:p-10 lg:border-l lg:border-t-0">
          <h3 className="text-base">{citationCheck.messagesTitle}</h3>
          <ul className="mt-4">
            {citationCheck.messages.map((message) => {
              const number = kept.indexOf(message.id) + 1;
              return (
                <li
                  key={message.id}
                  className={`-mx-3 rounded-lg px-3 py-3 transition-colors ${
                    activeId === message.id ? "bg-accent/15" : ""
                  }`}
                >
                  <p className="flex items-baseline justify-between gap-4 text-[0.95rem]">
                    <span className="font-semibold">{message.author}</span>
                    {isChecked && number > 0 ? (
                      <span className="cite !text-[0.8rem]">{number}</span>
                    ) : (
                      <span className="tabular-nums text-muted">#{message.id}</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-base leading-normal text-muted">{message.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
