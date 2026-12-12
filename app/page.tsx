import { BranchList } from "@/components/BranchList";
import { edges, nodes } from "@/lib/public-content";
import { OWNER_NAME } from "@/lib/site-config";

const tiers = [
  { className: "legend-canopy", label: "Last 12 months" },
  { className: "legend-mid", label: "1–2 years ago" },
  { className: "legend-trunk", label: "Earlier" },
];

export default function HomePage() {
  return (
    <>
      <nav className="primary-nav" aria-label="Primary">
        <a className="brand" href="#top" aria-label={`${OWNER_NAME} home`}>
          {OWNER_NAME}
        </a>
        <a className="nav-link" href="#tree">
          Tree
        </a>
        <a className="nav-link" href="#work">
          Work
        </a>
      </nav>

      <header className="hero" id="top">
        <h1 className="hero-title">{OWNER_NAME}</h1>
        <section className="legend" aria-label="Project age legend">
          {tiers.map((tier) => (
            <span className="legend-item" key={tier.className}>
              <i className={tier.className} aria-hidden="true" />
              {tier.label}
            </span>
          ))}
        </section>
      </header>

      <main className="page-shell" id="tree">
        <section aria-labelledby="work-heading" id="work">
          <h2 className="section-heading" id="work-heading">
            Selected work
          </h2>
          <BranchList nodes={nodes} edges={edges} />
        </section>
      </main>
    </>
  );
}
