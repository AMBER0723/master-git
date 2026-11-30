import Link from "next/link";
import { getPortfolio } from "@/lib/api";
import Heatmap from "@/components/Heatmap";
import CopyEmail from "@/components/CopyEmail";

// Supports **bold** inside descriptions.
const rich = (s: string) => s.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p));

export default async function Home() {
  const d = await getPortfolio();
  const logo = (name: string, src: string) =>
    src ? <img src={src} alt={name} className="logo" /> : <span className="logo">{name[0]}</span>;

  return (
    <main>
      <Heatmap lc={d.leetcode} />

      <h1>Hi, I&apos;m {d.profile.name.split(" ")[0]}</h1>
      <CopyEmail email={d.profile.email} />

      <section><h2>About</h2><p><strong>{d.profile.aboutLead}</strong> {d.profile.about}</p></section>

      <section>
        <h2>Work Experience</h2>
        {d.experience.map((e) => (
          <article key={e.company + e.period} className="job">
            {logo(e.company, e.logo)}
            <div className="job-main">
              <h3>{e.company}</h3>
              <span className="muted">{e.role}</span>
              {e.description && <p>{rich(e.description)}</p>}
            </div>
            <span className="muted period">{e.period}</span>
          </article>
        ))}
      </section>

      <section>
        <h2>Skills</h2>
        {d.skills.map((g) => (
          <div key={g.group} className="skillrow">
            <small>{g.group}</small>
            <div className="tags">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        ))}
      </section>

      <section>
        <h2>My Projects</h2>
        <div className="muted">Check out my latest work</div>
        <div className="grid">
          {d.projects.map((p) => (
            <article key={p.title} className="card">
              <h3>{p.title} <small>{p.period}</small></h3>
              <p>{p.description}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <div className="links">{p.links.filter((l) => l.href).map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Education</h2>
        {d.education.map((e) => (
          <article key={e.school} className="job">
            {logo(e.school, "")}
            <div className="job-main"><h3>{e.school}</h3><span className="muted">{e.degree} · {e.score}</span></div>
            <span className="muted period">{e.year}</span>
          </article>
        ))}
      </section>

      {d.posts.length > 0 && (
        <section>
          <h2>Technical writing</h2>
          {d.posts.map((p) => (
            <article key={p.slug} className="card">
              <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
              <p>{p.summary}</p><small>{p.date} · {p.readTime}</small>
            </article>
          ))}
        </section>
      )}

      <section>
        <h2>Get in Touch</h2>
        <p>{d.contact.blurb}</p>
        {d.links.calendar && <a className="btn" href={d.links.calendar}>Book a 30-min call</a>}
      </section>
    </main>
  );
}
