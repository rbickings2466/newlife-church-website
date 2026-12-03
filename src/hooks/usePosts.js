// Load all markdown files at build time via Vite's glob import
const rawFiles = import.meta.glob("/src/posts/*.md", {
  query: "?raw",
  eager: true,
});

function slugFromPath(path) {
  return path.replace(/^.*\//, "").replace(/\.md$/, "");
}

// Minimal front-matter parser — no Node.js dependencies, browser-safe.
// Handles simple key: "value" or key: value YAML between --- delimiters.
function parseFrontMatter(raw) {
  const src = typeof raw === "string" ? raw : (raw.default ?? "");
  const match = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: src };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    let val = line.slice(colon + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }

  return { data, content: match[2] };
}

function parsePost(path, raw) {
  const { data, content } = parseFrontMatter(raw.default ?? raw);
  return {
    slug: slugFromPath(path),
    title: data.title ?? "Untitled",
    date: data.date ?? "",
    scripture: data.scripture ?? "",
    series: data.series ?? "",
    image: data.image ?? null,
    excerpt: data.excerpt ?? "",
    content,
  };
}

const allPosts = Object.entries(rawFiles)
  .map(([path, raw]) => parsePost(path, raw))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export function usePosts() {
  return allPosts;
}

export function usePost(slug) {
  return allPosts.find((p) => p.slug === slug) ?? null;
}
