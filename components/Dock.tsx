import type { Portfolio } from "@/lib/types";

const S = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Home = () => <svg {...S}><path d="M3 11 12 3l9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>;
const Notes = () => <svg {...S}><path d="M13 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-5" /><path d="M9 8h3M9 12h2" /><path d="m18 3 3 3-7 7-4 1 1-4z" /></svg>;
const X = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
const LinkedIn = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.602 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.55 9h3.554v11.452H3.55z" /></svg>;
const Gh = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>;
const Scroll = () => <svg {...S}><path d="M8 21h10a3 3 0 0 0 3-3v-1H11v1a3 3 0 0 1-3 3zm0 0a3 3 0 0 1-3-3V6a3 3 0 0 0-2-2.8" /><path d="M5 3h13a2 2 0 0 1 2 2v12" /><path d="M9 8h7M9 12h7" /></svg>;

export default function Dock({ links }: { links: Portfolio["links"] }) {
  return (
    <nav className="dock" aria-label="Quick links">
      <a href="/" data-label="Home"><Home /></a>
      <a href="/blog" data-label="Blog"><Notes /></a>
      <span className="sep" />
      {links.x && <a href={links.x} data-label="X" target="_blank" rel="noreferrer"><X /></a>}
      {links.linkedin && <a href={links.linkedin} data-label="LinkedIn" target="_blank" rel="noreferrer"><LinkedIn /></a>}
      {links.github && <a href={links.github} data-label="GitHub" target="_blank" rel="noreferrer"><Gh /></a>}
      {links.resume && <a href={links.resume} data-label="Resume" target="_blank" rel="noreferrer"><Scroll /></a>}
    </nav>
  );
}
