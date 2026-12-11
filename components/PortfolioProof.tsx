import type { PublicLink } from "@/lib/public-content";

export function PortfolioProof({ certifications }: { certifications: PublicLink[] }) {
  return (
    <div className="proof-row" aria-label="Profile and certifications">
      <a className="proof-button" href="https://www.linkedin.com/in/kaitlin-yen" target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <span className="alum-box">Cal Poly Pomona Alum</span>
      <details className="certification-menu">
        <summary className="proof-button">Certifications</summary>
        <div className="certification-links">
          {certifications.map((link) => (
            <a href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label}</a>
          ))}
        </div>
      </details>
    </div>
  );
}
