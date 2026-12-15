import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFile, readdir, stat } from "node:fs/promises";

const MAX_IMAGE_BYTES = 800 * 1024;
const MAX_VIDEO_BYTES = 15 * 1024 * 1024;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const placeholderUrl = "https://firstnamelastname.com";

function allStrings(value, currentPath = "content") {
  if (typeof value === "string") return [[currentPath, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => allStrings(item, `${currentPath}[${index}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, item]) => allStrings(item, `${currentPath}.${key}`));
  return [];
}

export function validateContent({ nodes = [], edges = [], mdx = [], fileSizes = null, siteUrl = process.env.SITE_URL ?? placeholderUrl, production = false, requireCaseStudies = false }) {
  const errors = [];
  const nodeIds = new Set();
  for (const [index, node] of nodes.entries()) {
    const id = typeof node.id === "string" && node.id ? node.id : `index ${index}`;
    if (nodeIds.has(node.id)) errors.push(`Node "${id}": id must be unique.`);
    nodeIds.add(node.id);
    const result = node.result;
    if (result == null || (typeof result === "string" && (!result.trim() || /\[x\]/i.test(result)))) {
      errors.push(`Node "${id}": result is blank or contains the [X] placeholder.`);
    }
    for (const [fieldPath, value] of allStrings(node, `nodes[${index}]`)) {
      if (/TODO/i.test(value)) errors.push(`Content "${fieldPath}": TODO text is not allowed in a build.`);
    }
    if (node.permissions === "uncleared") {
      errors.push(`Node "${id}": cannot publish while permissions are uncleared.`);
    }
    const mediaGroups = [
      ["images", node.images ?? [], ["src"], MAX_IMAGE_BYTES],
      ["videos", node.videos ?? [], ["src", "poster"], MAX_VIDEO_BYTES],
    ];
    for (const [kind, items, fileKeys, maxBytes] of mediaGroups) {
      for (const [i, item] of items.entries()) {
        const label = `Node "${id}": ${kind}[${i}]`;
        if (!item.alt?.trim()) errors.push(`${label}: alt text is empty.`);
        if (!item.caption?.trim()) errors.push(`${label}: caption is empty.`);
        for (const key of fileKeys) {
          const src = item[key];
          if (!src) { if (key === "src") errors.push(`${label}: src is missing.`); continue; }
          if (!src.startsWith(`/images/${node.id}/`)) {
            errors.push(`${label}: ${key} "${src}" must start with /images/${node.id}/.`);
          }
          if (fileSizes) {
            const size = fileSizes[src];
            if (size == null) errors.push(`${label}: file "${src}" does not exist in public/.`);
            else if (key === "src" && size > maxBytes) errors.push(`${label}: file "${src}" is ${Math.round(size / 1024)} KB, over the limit.`);
          }
        }
      }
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
  }
  const ids = new Set(nodes.map((node) => node.id));
  const edgeSignatures = new Set();
  for (const edge of edges) {
    const edgeId = edge.id ?? `${edge.from}->${edge.to}`;
    const signature = `${edge.from}\u0000${edge.to}\u0000${edge.kind}`;
    if (edgeSignatures.has(signature)) errors.push(`Edge "${edgeId}": duplicate from/to/kind relationship.`);
    edgeSignatures.add(signature);
    if (edge.from === edge.to) errors.push(`Edge "${edgeId}": from and to nodes must differ.`);
    if (!["led_to", "concept", "parallel"].includes(edge.kind)) errors.push(`Edge "${edgeId}": kind is invalid.`);
    for (const endpoint of ["from", "to"]) {
      if (!ids.has(edge[endpoint])) errors.push(`Edge "${edgeId}": ${endpoint} node "${edge[endpoint]}" does not exist.`);
    }
  }
  if (requireCaseStudies) {
    const documentIds = new Set(mdx.map((document, index) => path.basename(typeof document === "string" ? `${index}.mdx` : document.path, ".mdx")));
    for (const id of ids) if (!documentIds.has(id)) errors.push(`Node "${id}": case-study document is missing.`);
    for (const id of documentIds) if (!ids.has(id)) errors.push(`Case study "${id}": no published node exists.`);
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
  const siteUrl = process.env.SITE_URL ?? placeholderUrl;
  const mdx = [];
  const mdxDir = path.join(root, "content/case-studies");
  const fileSizes = {};
  for (const node of nodes) {
    for (const item of [...(node.images ?? []), ...(node.videos ?? [])]) {
      for (const key of ["src", "poster"]) {
        const src = item[key];
        if (!src) continue;
        try { fileSizes[src] = (await stat(path.join(root, "public", src))).size; }
        catch (error) { if (error.code !== "ENOENT") throw error; }
      }
    }
  }
  try {
    for (const name of await readdir(mdxDir)) {
      if (name.endsWith(".mdx")) mdx.push({ path: `content/case-studies/${name}`, content: await readFile(path.join(mdxDir, name), "utf8") });
    }
  } catch (error) { if (error.code !== "ENOENT") throw error; }
  return { nodes, edges, mdx, siteUrl, fileSizes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const fixturePath = process.argv[2];
    const content = fixturePath ? await readJson(path.resolve(fixturePath), {}) : await loadProjectContent();
    const errors = validateContent({ ...content, production: content.production ?? process.env.PORTFOLIO_BUILD_MODE === "production", requireCaseStudies: !fixturePath });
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
