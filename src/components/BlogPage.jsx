import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import { usePosts } from "../hooks/usePosts";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PostCard({ post }) {
  return (
    <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {post.image ? (
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.parentElement.classList.add("hidden");
            }}
          />
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
          <BookOpen className="w-16 h-16 text-white/40" />
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {post.series && (
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
            {post.series}
          </span>
        )}

        <h2 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
          {post.title}
        </h2>

        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {formatDate(post.date)}
          </span>
          {post.scripture && (
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {post.scripture}
            </span>
          )}
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
          {post.excerpt}
        </p>

        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold text-sm transition-colors duration-200 mt-auto"
        >
          Read devotional <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const posts = usePosts();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-blue-700 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-blue-300" />
            <span className="text-blue-300 text-sm font-semibold uppercase tracking-widest">
              Pastoral Devotionals
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Devotionals</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Weekly reflections from God's Word to nourish your faith and
            strengthen your walk with Christ.
          </p>
        </div>
      </div>

      {/* Posts grid */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500 py-16">
            No devotionals yet — check back soon.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
