import { PortfolioViews } from "@/components/PortfolioViews";
import { edges, nodes } from "@/lib/public-content";

const tiers = [
  { className: "legend-canopy", label: "Last 12 months" },
  { className: "legend-mid", label: "1–2 years ago" },
  { className: "legend-trunk", label: "Earlier" },
];

export default function HomePage() {
  return (
    <PortfolioViews nodes={nodes} edges={edges}>
      <header className="hero" id="top">
        <h1 className="hero-title">Portfolio</h1>
        <section className="legend" aria-label="Project age legend">
          {tiers.map((tier) => (
            <span className="legend-item" key={tier.className}>
              <i className={tier.className} aria-hidden="true" />
              {tier.label}
            </span>
          ))}
        </section>
      </header>
    </PortfolioViews>
  );
}
