import React, { useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { marked } from "marked";
import { BookOpen, Calendar, ArrowLeft } from "lucide-react";
import { usePost } from "../hooks/usePosts";
import { churchInfo } from "../config/siteConfig";

marked.setOptions({ breaks: true });

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = usePost(slug);

  const html = useMemo(
    () => (post ? marked.parse(post.content) : ""),
    [post]
  );

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const canonicalUrl = `${churchInfo.website}/blog/${post.slug}`;
  const ogImage = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `${churchInfo.website}${post.image}`
    : `${churchInfo.website}/NL_Logo_300.jpg`;

  return (
    <>
      <Helmet>
        <title>{post.title} — {churchInfo.shortName} Devotionals</title>
        <meta name="description" content={post.excerpt} />
        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="628" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content={churchInfo.name} />
        {post.date && (
          <meta property="article:published_time" content={post.date} />
        )}
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={ogImage} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Featured image */}
        {post.image && (
          <div className="w-full h-72 md:h-96 overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.closest("div").classList.add("hidden");
              }}
            />
          </div>
        )}

        {/* Article */}
        <div className="max-w-2xl mx-auto px-4 py-10 md:py-14">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold text-sm mb-8 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all devotionals
          </Link>

          {/* Meta */}
          {post.series && (
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
              {post.series}
            </p>
          )}
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
            {post.date && (
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDate(post.date)}
              </span>
            )}
            {post.scripture && (
              <span className="flex items-center gap-1.5 font-medium text-blue-700">
                <BookOpen className="w-4 h-4" />
                {post.scripture}
              </span>
            )}
          </div>

          {/* Body — large, readable type */}
          <div
            className="prose prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-gray-900
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:text-lg
              prose-strong:text-gray-900
              prose-em:text-gray-600
              prose-hr:border-gray-300
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
              prose-blockquote:border-blue-600 prose-blockquote:text-gray-600 prose-blockquote:italic"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {/* Footer CTA */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all devotionals
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
