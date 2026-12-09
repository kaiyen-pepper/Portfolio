import { BranchList } from "@/components/BranchList";
import { edges, nodes } from "@/lib/public-content";

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Selected work</p>
        <h1>Verify the work, not just the person.</h1>
      </header>
      <section aria-labelledby="work-heading">
        <h2 id="work-heading">Projects and experience</h2>
        <BranchList nodes={nodes} edges={edges} />
      </section>
    </main>
  );
}
