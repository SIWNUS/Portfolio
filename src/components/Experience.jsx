import { background, experiences, projects, skillGroups } from "../data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="section bg-surface">
      <div className="wrap">
        <h2 className="title">Experience</h2>

        <ol className="mt-14 space-y-14">
          {experiences.map((job) => (
            <li key={job.role} className="grid gap-x-16 gap-y-4 lg:grid-cols-[20rem_1fr]">
              <div>
                <h3 className="text-2xl tracking-tight">{job.role}</h3>
                <p className="mt-1 text-muted">{job.company}</p>
                <p className="text-muted">{job.period}</p>
              </div>
              <ul className="max-w-[44rem] space-y-3 lg:pt-1">
                {job.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-x-16 gap-y-14 border-t border-line pt-14 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-2xl tracking-tight">Skills</h3>
            <dl className="mt-5 space-y-4">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <dt className="font-semibold">{group.title}</dt>
                  <dd className="text-muted">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-2xl tracking-tight">Education and learning</h3>
            <ul className="mt-5 space-y-4">
              {background.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl tracking-tight">Earlier projects</h3>
            <ul className="mt-5 space-y-4">
              {projects.map((project) => (
                <li key={project.name}>
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer" className="link font-semibold">
                      {project.name}
                    </a>
                  ) : (
                    <span className="font-semibold">{project.name}</span>
                  )}
                  <p className="text-muted">{project.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
