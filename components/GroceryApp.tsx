"use client";

import { useMemo, useState } from "react";

type Item = {
  name: string;
  section: string;
  unit: string;
  amount: number;
  price: number;
  packageSize?: number;
  sources: Array<"chicken" | "soup">;
  chicken?: number;
  soup?: number;
  pantry?: boolean;
};

// Initial grocery values follow the checked-in Better-Grocery-List demo shown in the reference.
const items: Item[] = [
  { name: "Garlic", section: "Produce", unit: "clove", amount: 7, price: 1.99, packageSize: 10, sources: ["chicken", "soup"], chicken: 2, soup: 5 },
  { name: "Lime", section: "Produce", unit: "item", amount: 2, price: 1.49, packageSize: 3, sources: ["chicken"], chicken: 2 },
  { name: "Cilantro", section: "Produce", unit: "bunch", amount: 1, price: 0.89, packageSize: 1, sources: ["chicken"], chicken: 1 },
  { name: "Baby Spinach", section: "Produce", unit: "oz", amount: 5, price: 2.99, packageSize: 5, sources: ["soup"], soup: 5 },
  { name: "Yellow Onion", section: "Produce", unit: "item", amount: 0, price: 2.49, packageSize: 3, sources: ["soup"], soup: 0 },
  { name: "Lemon", section: "Produce", unit: "item", amount: 1, price: 1.49, packageSize: 2, sources: ["soup"], soup: 1 },
  { name: "Chicken Breast", section: "Meat & Seafood", unit: "lb", amount: 1.5, price: 8.99, packageSize: 2, sources: ["chicken"], chicken: 1.5 },
  { name: "Extra Virgin Olive Oil", section: "Spices & Oils", unit: "tbsp", amount: 0, price: 0, sources: ["chicken", "soup"], chicken: 0, soup: 0, pantry: true },
  { name: "Kosher Salt", section: "Spices & Oils", unit: "tsp", amount: 0, price: 0, sources: ["chicken", "soup"], chicken: 0, soup: 0, pantry: true },
  { name: "Black Pepper", section: "Spices & Oils", unit: "tsp", amount: 0, price: 0, sources: ["soup"], soup: 0, pantry: true },
  { name: "Chipotle in Adobo", section: "Canned & Dry Goods", unit: "oz", amount: 3.5, price: 1.89, packageSize: 7, sources: ["chicken"], chicken: 3.5 },
  { name: "Black Beans", section: "Canned & Dry Goods", unit: "can", amount: 1, price: 1.19, packageSize: 1, sources: ["chicken"], chicken: 1 },
  { name: "Cannellini Beans", section: "Canned & Dry Goods", unit: "can", amount: 2, price: 1.19, packageSize: 1, sources: ["soup"], soup: 2 },
  { name: "Vegetable Broth", section: "Canned & Dry Goods", unit: "cup", amount: 3, price: 2.29, packageSize: 4, sources: ["soup"], soup: 3 },
  { name: "Diced Tomatoes", section: "Canned & Dry Goods", unit: "can", amount: 1, price: 1.29, packageSize: 1, sources: ["soup"], soup: 1 },
  { name: "Basmati Rice", section: "Pantry", unit: "cup", amount: 1.5, price: 3.29, packageSize: 4, sources: ["chicken"], chicken: 1.5 },
];

const recipes = [
  { id: "chicken", label: "How to Meal Prep Chicken (High-Protein Bowls)", color: "lime" },
  { id: "soup", label: "Creamy White Bean & Kale Soup (High-Protein One-Pot)", color: "lilac" },
] as const;

const sectionOrder = ["Produce", "Meat & Seafood", "Dairy", "Spices & Oils", "Canned & Dry Goods", "Pantry", "Other"];

function formatAmount(value: number) {
  return Number.isInteger(value) ? String(value) : String(value).replace(/\.0$/, "");
}

export function GroceryApp() {
  const [tab, setTab] = useState<string>("all");
  const [packaging, setPackaging] = useState<"loose" | "bulk">("bulk");
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const shownItems = useMemo(() => items.filter((item) => tab === "all" || item.sources.includes(tab as "chicken" | "soup")), [tab]);
  const displayAmount = (item: Item) => tab === "all" ? item.amount : item[tab as "chicken" | "soup"] ?? item.amount;
  const displayPrice = (item: Item) => packaging === "bulk"
    ? (displayAmount(item) > 0 && item.packageSize ? Math.ceil(displayAmount(item) / item.packageSize) * item.price : 0)
    : item.packageSize ? (displayAmount(item) / item.packageSize) * item.price : 0;
  const estimatedTotal = shownItems.reduce((total, item) => total + displayPrice(item), 0);
  const sections = sectionOrder.map((section) => ({
    name: section,
    items: shownItems.filter((item) => item.section === section),
  })).filter((section) => section.items.length > 0);

  function toggleItem(name: string) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  return (
    <div className="grocery-app">
      {!sidebarOpen && (
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
          <span className="sidebar-icon" aria-hidden="true">›</span><span>SIDEBAR</span>
        </button>
      )}
      {sidebarOpen && <button className="sidebar-scrim" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar" />}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`} aria-hidden={!sidebarOpen} inert={!sidebarOpen}>
        <div className="sidebar-heading">
          <div><span>Meal Prep</span><span>Grocery Engine</span></div>
          <button onClick={() => setSidebarOpen(false)} aria-label="Collapse sidebar">×</button>
        </div>
        <p className="sidebar-intro">Paste YouTube cooking videos or tap presets below. Ingredients normalize across recipes, deduct pantry stock, and group by aisle.</p>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <button>＋ <span>ADD RECIPE</span></button>
          <button>▤ <span>CURRENT PANTRY</span></button>
          <button className="nav-current">▣ <span>GROCERY LIST</span><small>2 RECIPES</small></button>
          <button>$ <span>PRICE CATALOG</span></button>
          <button>➤ <span>SMS HANDOFF</span></button>
        </nav>
        <div className="sidebar-footer"><span>LOCAL ENGINE: <b>ACTIVE (OFFLINE)</b></span><span>LLM PARSER: <b>GEMINI 3.8 FLASH</b></span><small>FOLIO SYSTEM • REVISION 2.4</small></div>
      </aside>

      <main className="receipt-stage">
        <article className="receipt">
          <div className="receipt-edge" aria-hidden="true" />
          <div className="receipt-content">
            <header className="receipt-header">
              <h1>Master Grocery List</h1>
              <p>OFFICIAL ITEMIZATION STATEMENT</p>
            </header>

            <div className="recipe-tabs" role="tablist" aria-label="Recipe filter">
              <button role="tab" aria-selected={tab === "all"} className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>ALL RECIPES (NET TOTAL)</button>
              {recipes.map((recipe) => (
                <button key={recipe.id} role="tab" aria-selected={tab === recipe.id} className={tab === recipe.id ? "active" : ""} onClick={() => setTab(recipe.id)}>
                  <span className={`recipe-dot ${recipe.color}`} aria-hidden="true" />{recipe.label}
                </button>
              ))}
            </div>

            <section className="packaging-control" aria-label="Packaging mode">
              <div className="packaging-label"><span className="stack-icon" aria-hidden="true">▱</span><span>PACKAGING MODE:</span></div>
              <div className="packaging-options">
                <button className={packaging === "loose" ? "active" : ""} aria-pressed={packaging === "loose"} onClick={() => setPackaging("loose")}>MINIMUM NEEDED<br />(LOOSE)</button>
                <button className={packaging === "bulk" ? "active" : ""} aria-pressed={packaging === "bulk"} onClick={() => setPackaging("bulk")}>BULK PACKAGING<br />(RETAIL)</button>
              </div>
            </section>

            <div className="grocery-sections">
              {sections.map(({ name, items: rows }) => {
                const toBuy = rows.filter((item) => displayAmount(item) > 0).length;
                return (
                  <section className="grocery-section" key={name} aria-labelledby={`section-${name}`}>
                    <div className="section-heading"><h2 id={`section-${name}`}>SECTION: {name}</h2><span>{toBuy} to buy</span></div>
                    <ul className="item-list">
                      {rows.map((item) => (
                        <li className={`item-row ${checked.has(item.name) ? "item-checked" : ""}`} key={item.name}>
                          <button className="item-check" onClick={() => toggleItem(item.name)} aria-label={`${checked.has(item.name) ? "Mark unbought" : "Mark bought"}: ${item.name}`} aria-pressed={checked.has(item.name)}>{checked.has(item.name) ? "✓" : ""}</button>
                          <span className="item-name">{item.name}</span>
                          <span className="item-recipe-dots" aria-label={`Used in ${item.sources.length} recipes`}>
                            {item.sources.map((source) => <i key={source} className={`recipe-dot ${recipes.find((recipe) => recipe.id === source)?.color}`} />)}
                          </span>
                          {item.pantry && <span className="pantry-tag">PANTRY STOCKED</span>}
                          <span className="item-leader" aria-hidden="true" />
                          <strong className="item-amount">{formatAmount(displayAmount(item))} {item.unit}</strong>
                          <span className="item-price">${displayPrice(item).toFixed(2)}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>

            <footer className="receipt-footer">
              <div className="estimate"><span>ESTIMATION MODE: <b>{packaging === "bulk" ? "STANDARD BULK PACKAGING" : "MINIMUM LOOSE NEEDED"}</b></span><div><div><em>Grocery Estimation</em><small>{packaging === "bulk" ? "Actual out-of-pocket register total" : "Exact recipe consumed cost"}</small></div><strong>${estimatedTotal.toFixed(2)}</strong></div></div>
              <button className="sms-button">PROCEED TO SMS HANDOFF <span aria-hidden="true">→</span></button>
            </footer>
          </div>
          <div className="receipt-edge receipt-edge-bottom" aria-hidden="true" />
        </article>
      </main>
    </div>
  );
}
