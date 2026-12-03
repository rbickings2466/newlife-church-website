import matter from "gray-matter";

// Load all markdown files at build time via Vite's glob import
const rawFiles = import.meta.glob("/src/posts/*.md", {
  query: "?raw",
  eager: true,
});

function slugFromPath(path) {
  return path.replace(/^.*\//, "").replace(/\.md$/, "");
}

function parsePost(path, raw) {
  const { data, content } = matter(raw.default ?? raw);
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
