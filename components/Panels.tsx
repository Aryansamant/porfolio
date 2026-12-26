import type { ReactNode } from "react";
import { board, education, jobs, menu, profile, projects, repos, type Project } from "@/lib/data";

export function MenuBoard() {
  return (
    <div className="menu-grid">
      {menu.map((s) => (
        <div key={s.name} className="menu-sec">
          <h3>{s.name}</h3>
          <p className="chalk-note">{s.note}</p>
          <ul>
            {s.items.map((i) => (
              <li key={i}>
                <span>{i}</span>
                <i aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className={`banner ${p.color}`}>
      <p className="kicker">{p.kicker}</p>
      <h3>{p.name}</h3>
      <p className="dates">{p.dates}</p>
      <p className="stat">
        <b>{p.stat}</b> <span>{p.statLabel}</span>
      </p>
      <ul className="points">
        {p.points.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className="tags">
        {p.stack.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </p>
      {p.link ? (
        <a className="btn" href={p.link} target="_blank" rel="noreferrer">
          View on GitHub
        </a>
      ) : (
        <p className="small">Research code is private while the work is under review.</p>
      )}
    </article>
  );
}

export function PastryCase() {
  return (
    <div className="pastries">
      {repos.map((r) => (
        <a key={r.name} className="pastry" href={r.link} target="_blank" rel="noreferrer">
          <span className="lang">{r.lang}</span>
          <b>{r.name}</b>
          <span>{r.about}</span>
        </a>
      ))}
    </div>
  );
}

export function About() {
  return (
    <div className="about">
      <p className="lead">{profile.intro}</p>
      <p>
        Based in {profile.location}. Looking for data science, ML and data engineering roles starting in 2027.
      </p>
    </div>
  );
}

export function Work() {
  return (
    <ol className="jobs">
      {jobs.map((j) => (
        <li key={j.role}>
          <p className="dates">{j.dates}</p>
          <h3>{j.role}</h3>
          <p className="org">
            {j.org} · {j.place}
          </p>
          <ul className="points">
            {j.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Shelf() {
  return (
    <div className="edu">
      {education.map((e) => (
        <div key={e.school} className="book">
          <p className="dates">{e.dates}</p>
          <h3>{e.school}</h3>
          <p className="org">{e.degree}</p>
          {e.detail && <p className="small">Coursework: {e.detail}</p>}
        </div>
      ))}
    </div>
  );
}

export function Board() {
  return (
    <div className="board">
      <div className="note">
        <h3>Certifications</h3>
        <ul>
          {board.certs.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div className="note sky">
        <h3>Leadership & wins</h3>
        <ul>
          {board.wins.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <div className="contact">
      <p className="lead">Hiring, collaborating, or just want to talk data over coffee? Leave a note in the jar.</p>
      <ul className="links">
        <li>
          <a href={`mailto:${profile.email}`}>Email</a>
          <span>{profile.email}</span>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <span>aryan-samant</span>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <span>@Aryansamant</span>
        </li>
        <li>
          <a href={profile.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
          <span>One page, to go</span>
        </li>
      </ul>
    </div>
  );
}

export const panels: Record<string, { title: string; body: () => ReactNode }> = {
  menu: { title: "The full menu (skills)", body: MenuBoard },
  p0: { title: "Counter banner", body: () => <ProjectCard p={projects[0]} /> },
  p1: { title: "Counter banner", body: () => <ProjectCard p={projects[1]} /> },
  p2: { title: "Counter banner", body: () => <ProjectCard p={projects[2]} /> },
  repos: { title: "Pastry case: more from GitHub", body: PastryCase },
  about: { title: "Meet your barista", body: About },
  work: { title: "Shots pulled so far (experience)", body: Work },
  shelf: { title: "The bookshelf (education)", body: Shelf },
  board: { title: "Notice board", body: Board },
  contact: { title: "Tip jar: say hello", body: Contact },
};
