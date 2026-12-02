"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts as defaultBlogs } from "@/data/blogs";
import { api, BlogRecord } from "@/lib/api";
import { isDynamicImageSrc } from "@/lib/imageUpload";

function resolveBlogCover(post: BlogRecord): string {
  if (typeof post.coverImage === "string" && post.coverImage.trim()) {
    return post.coverImage;
  }
  if (post.coverImage && typeof post.coverImage === "object" && post.coverImage.url?.trim()) {
    return post.coverImage.url;
  }
  if (typeof post.imageUrl === "string" && post.imageUrl.trim()) {
    return post.imageUrl;
  }
  return "/cultural.jpg";
}

function formatBlogDate(post: BlogRecord): string {
  const raw = post.publishedDate || post.date || post.createdAt;
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return String(raw);
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogListingPage() {
  const [blogs, setBlogs] = useState<BlogRecord[]>(defaultBlogs);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    const syncBlogs = async () => {
      const res = await api.blogs.getAllPublic();
      if (isMounted && res.success && res.data) {
        setBlogs(res.data);
      }
    };

    void syncBlogs();

    const handleDataUpdate = () => {
      void syncBlogs();
    };
    window.addEventListener("rj_data_updated", handleDataUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener("rj_data_updated", handleDataUpdate);
    };
  }, []);

  const categories = [
    "All",
    "Radio Stories",
    "Travel",
    "Events",
    "Lifestyle",
    "Behind The Scenes",
  ];

  const filteredPosts = blogs.filter((post) => {
    const matchesCat =
      activeCategory === "All" || post.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesQuery =
      searchQuery.trim() === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.tags || []).some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCat && matchesQuery;
  });

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#171717] text-white">
        {/* ================================================== */}
        {/* BLOG HERO HEADER (DARK CHARCOAL)                   */}
        {/* ================================================== */}
        <section className="bg-[#171717] text-white pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-[#2A2A2A] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
            <div className="w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_center,_#FF5A1F_0%,_transparent_70%)]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-4 relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] border border-[#333333] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#FF9F1C]" />
              Stories, Logs & Insights
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
              The RJ Anshuman Blog
            </h1>
            <p className="text-[#D1D1D1] text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
              Personal reflections on morning radio broadcasting, travel narratives across Rajasthan, and behind-the-scenes stagecraft notes.
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-2">
              <span className="w-8 h-1 bg-[#FF5A1F] rounded-full" />
              <span className="w-3 h-1 bg-[#FF9F1C] rounded-full" />
              <span className="w-1.5 h-1 bg-white/40 rounded-full" />
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* SEARCH & CATEGORY FILTERING                        */}
        {/* ================================================== */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 space-y-10 md:space-y-12">
          <div className="space-y-6">
            {/* Search Input */}
            <div className="max-w-md mx-auto relative px-2 sm:px-0">
              <Search className="w-4 h-4 absolute left-6 sm:left-4 top-1/2 -translate-y-1/2 text-[#777777]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories, forts, radio tips..."
                className="w-full bg-[#222222] border border-[#333333] rounded-full pl-11 pr-5 py-3 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#FF5A1F] focus:ring-2 focus:ring-[#FF5A1F]/20 shadow-md"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${activeCategory === cat
                    ? "bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/30"
                    : "bg-[#222222] text-[#D1D1D1] hover:text-white hover:bg-[#2A2A2A] border border-[#333333]"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* ================================================== */}
          {/* BLOG POSTS GRID                                    */}
          {/* ================================================== */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-[#222222] rounded-3xl border border-dashed border-[#333333] p-8 max-w-md mx-auto text-white">
              <p className="text-[#D1D1D1] font-bold text-sm">No stories found matching your filter.</p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs text-[#FF5A1F] font-bold uppercase underline cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, idx) => {
                const postKey = post.id || post._id || `post-${idx}`;
                const coverSrc = resolveBlogCover(post);

                return (
                  <article
                    key={postKey}
                    className="bg-[#222222] rounded-3xl overflow-hidden border border-[#333333] shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 flex flex-col justify-between group"
                  >
                    {/* Cover Image */}
                    <Link href={`/blog/${post.slug || postKey}`} className="relative aspect-[16/10] w-full bg-[#171717] overflow-hidden block">
                      <Image
                        src={coverSrc}
                        alt={post.title || "Blog Post"}
                        fill
                        unoptimized={isDynamicImageSrc(coverSrc)}
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F] text-white shadow-xs">
                        {post.category}
                      </span>
                    </div>
                  </Link>

                  {/* Body Content */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[11px] text-[#B5B5B5] font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" />
                          {formatBlogDate(post)}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-[#FF5A1F] transition-colors leading-snug">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-xs md:text-sm text-[#D1D1D1] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#333333] flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {(post.tags || []).slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] bg-[#171717] text-[#B5B5B5] px-2 py-0.5 rounded font-medium border border-[#333333]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5A1F] group-hover:underline uppercase tracking-wider"
                      >
                        Read Story
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
