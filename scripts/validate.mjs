import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const placeholderUrl = "https://firstnamelastname.com";
const nodeFields = [
  "title", "one_line", "role", "dates", "trigger", "problem", "user",
  "reasoning", "key_decision", "why", "result", "learned",
];

function allStrings(value, currentPath = "content") {
  if (typeof value === "string") return [[currentPath, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => allStrings(item, `${currentPath}[${index}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, item]) => allStrings(item, `${currentPath}.${key}`));
  return [];
}

function numericClaims(value) {
  const claims = [];
  const tokenPattern = /\b\d{1,3}(?:,\d{3})+(?:\.\d+)?%?|\b\d+(?:\.\d+)?%?\b/g;
  for (const match of value.matchAll(tokenPattern)) {
    const start = match.index;
    const end = start + match[0].length;
    const before = value.slice(Math.max(0, start - 1), start);
    const after = value.slice(end, end + 1);
    const around = value.slice(Math.max(0, start - 12), Math.min(value.length, end + 12));
    if (before === "/" || after === "/" || /https?:\/\//i.test(around)) continue;
    if (/\b\d{4}[-/]\d{1,2}[-/]\d{1,2}\b|\b\d{1,2}[-/]\d{4}\b|\b\d{4}\s*[–-]\s*\d{4}\b/.test(around)) continue;
    if (/[a-z_-]/i.test(before) || /[a-z_-]/i.test(after)) continue;
    claims.push(match[0]);
  }
  return [...new Set(claims)];
}

export function validateContent({ nodes = [], edges = [], mdx = [], siteUrl = process.env.SITE_URL ?? placeholderUrl, production = false }) {
  const errors = [];
  for (const [index, node] of nodes.entries()) {
    const id = typeof node.id === "string" && node.id ? node.id : `index ${index}`;
    const result = node.result;
    if (result == null || (typeof result === "string" && (!result.trim() || /\[x\]/i.test(result)))) {
      errors.push(`Node "${id}": result is blank or contains the [X] placeholder.`);
    }
    for (const [fieldPath, value] of allStrings(node, `nodes[${index}]`)) {
      if (/TODO/i.test(value)) errors.push(`Content "${fieldPath}": TODO text is not allowed in a build.`);
    }
    if (node.status === "shipped" && node.permissions === "uncleared") {
      errors.push(`Node "${id}": cannot publish while permissions are uncleared.`);
    }
    const factual = nodeFields.map((field) => node[field]).filter((value) => typeof value === "string" || (field === "result" && typeof value === "number")).join(" ");
    const claims = numericClaims(factual);
    const source = typeof node.source === "string" ? node.source.trim() : "";
    if (claims.length && (!source || /TODO/i.test(source))) {
      for (const claim of claims) errors.push(`Node "${id}": numeric claim "${claim}" has no source.`);
    }
  }
  for (const [index, edge] of edges.entries()) {
    for (const [fieldPath, value] of allStrings(edge, `edges[${index}]`)) {
      if (/TODO/i.test(value)) errors.push(`Content "${fieldPath}": TODO text is not allowed in a build.`);
    }
  }
  for (const [index, document] of mdx.entries()) {
    const file = typeof document === "string" ? `content/case-studies/${index}.mdx` : document.path;
    const body = typeof document === "string" ? document : document.content;
    if (/TODO/i.test(body)) errors.push(`Content "${file}": TODO text is not allowed in a build.`);
    const node = nodes.find((entry) => entry.id === path.basename(file, ".mdx"));
    if (node && typeof body === "string") {
      const claims = numericClaims(body);
      const source = typeof node.source === "string" ? node.source.trim() : "";
      if (claims.length && (!source || /TODO/i.test(source))) {
        for (const claim of claims) errors.push(`Node "${node.id}": numeric claim "${claim}" has no source.`);
      }
    }
  }
  const ids = new Set(nodes.map((node) => node.id));
  for (const edge of edges) {
    const edgeId = edge.id ?? `${edge.from}->${edge.to}`;
    for (const endpoint of ["from", "to"]) {
      if (!ids.has(edge[endpoint])) errors.push(`Edge "${edgeId}": ${endpoint} node "${edge[endpoint]}" does not exist.`);
    }
  }
  if (production && (!siteUrl?.trim() || siteUrl === placeholderUrl || siteUrl === "firstnamelastname.com")) {
    errors.push("Production build: SITE_URL still uses the placeholder; configure the production domain.");
  }
  return errors;
}

async function readJson(file, fallback) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

async function loadProjectContent() {
  const nodes = await readJson(path.join(root, "content/nodes.json"), []);
  const edges = await readJson(path.join(root, "content/edges.json"), []);
  let siteUrl = process.env.SITE_URL ?? placeholderUrl;
  try {
    const config = await readFile(path.join(root, "lib/site-config.ts"), "utf8");
    const configured = config.match(/export\s+const\s+SITE_URL\s*=\s*["']([^"']*)["']/);
    if (configured) siteUrl = configured[1];
  } catch (error) { if (error.code !== "ENOENT") throw error; }
  const mdx = [];
  const mdxDir = path.join(root, "content/case-studies");
  try {
    for (const name of await readdir(mdxDir)) {
      if (name.endsWith(".mdx")) mdx.push({ path: `content/case-studies/${name}`, content: await readFile(path.join(mdxDir, name), "utf8") });
    }
  } catch (error) { if (error.code !== "ENOENT") throw error; }
  return { nodes, edges, mdx, siteUrl };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const fixturePath = process.argv[2];
    const content = fixturePath ? await readJson(path.resolve(fixturePath), {}) : await loadProjectContent();
    const errors = validateContent({ ...content, production: content.production ?? process.env.PORTFOLIO_BUILD_MODE === "production" });
    if (errors.length) {
      for (const error of errors) console.error(error);
      process.exitCode = 1;
    } else {
      console.log("Content validation passed.");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
