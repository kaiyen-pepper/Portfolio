import { PortfolioViews } from "@/components/PortfolioViews";
import { PortfolioProof } from "@/components/PortfolioProof";
import { edges, nodes } from "@/lib/public-content";
import { OWNER_NAME } from "@/lib/site-config";
import { orderPortfolioNodes } from "@/lib/tree-layout";

const displayedNodes = orderPortfolioNodes(nodes);
const certificationLinks = nodes.find((node) => node.id === "claude-101-and-ai-fluency-certifications")?.links ?? [];

const tiers = [
  { className: "legend-canopy", label: "Last 12 months" },
  { className: "legend-mid", label: "1–2 years ago" },
  { className: "legend-trunk", label: "Earlier" },
];

export default function HomePage() {
  return (
    <PortfolioViews nodes={displayedNodes} edges={edges}>
      <header className="hero" id="top">
        <h1 className="hero-title">{OWNER_NAME}</h1>
        <p className="hero-lead">Software Engineer. Verify the work, not just the person.</p>
        <PortfolioProof certifications={certificationLinks} />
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
