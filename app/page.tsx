import Cafe from "@/components/Cafe";
import { About, Board, Contact, MenuBoard, PastryCase, ProjectCard, Shelf, Work } from "@/components/Panels";
import { profile, projects } from "@/lib/data";

const nav = [
  ["#menu", "Menu"],
  ["#counter", "Projects"],
  ["#barista", "Experience"],
  ["#shelf", "Education"],
  ["#pickup", "Contact"],
];

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap row">
          <a href="#" className="logo">
            <span className="mark" aria-hidden="true">A</span>
            {profile.cafe}
          </a>
          <nav className="scroll">
            {nav.map(([h, t]) => (
              <a key={h} href={h}>{t}</a>
            ))}
          </nav>
          <a className="btn small-btn" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="chalk-line">Now brewing in {profile.location}</p>
              <h1>{profile.name}</h1>
              <p className="role">{profile.role}</p>
              <p>{profile.intro}</p>
              <p className="hint">Click anything in the café: the menu board, the counter banners, the barista, even the tip jar.</p>
              <div className="cta">
                <a className="btn" href="#counter">See the projects</a>
                <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
            <Cafe />
          </div>
        </section>

        <section id="menu" className="band chalkboard">
          <div className="wrap">
            <h2>The menu</h2>
            <p className="sub">Everything I work with, poured by category.</p>
            <MenuBoard />
          </div>
        </section>

        <section id="counter" className="band terracotta">
          <div className="wrap">
            <h2>On the counter</h2>
            <p className="sub">Featured projects, with the numbers that came out of them.</p>
            <div className="banners">
              {projects.map((p) => (
                <ProjectCard key={p.short} p={p} />
              ))}
            </div>
            <h3 className="case-title">The pastry case: more from GitHub</h3>
            <PastryCase />
          </div>
        </section>

        <section id="barista" className="band plain">
          <div className="wrap two">
            <div>
              <h2>Meet the barista</h2>
              <About />
            </div>
            <div>
              <h2>Shots pulled so far</h2>
              <Work />
            </div>
          </div>
        </section>

        <section id="shelf" className="band oat">
          <div className="wrap two">
            <div>
              <h2>The bookshelf</h2>
              <Shelf />
            </div>
            <div>
              <h2>Notice board</h2>
              <Board />
            </div>
          </div>
        </section>

        <section id="pickup" className="band chalkboard">
          <div className="wrap">
            <h2>Order pickup</h2>
            <Contact />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="chalk-line">Brewed with Next.js · served on Vercel</span>
        </div>
      </footer>
    </>
  );
}
