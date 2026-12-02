"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, ArrowUpRight } from "lucide-react";
import { blogPosts as defaultBlogs } from "@/data/blogs";
import { api, BlogRecord } from "@/lib/api";
import SectionHeading from "@/components/SectionHeading";
import { isDynamicImageSrc } from "@/lib/imageUpload";

function resolveBlogCover(blog: BlogRecord): string {
  if (typeof blog.coverImage === "string" && blog.coverImage.trim()) {
    return blog.coverImage;
  }
  if (blog.coverImage && typeof blog.coverImage === "object" && blog.coverImage.url?.trim()) {
    return blog.coverImage.url;
  }
  if (typeof blog.imageUrl === "string" && blog.imageUrl.trim()) {
    return blog.imageUrl;
  }
  return "/cultural.jpg";
}

function formatBlogDate(blog: BlogRecord): string {
  const raw = blog.publishedDate || blog.date || blog.createdAt;
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return String(raw);
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function LatestBlogsSection() {
  const [blogs, setBlogs] = useState<BlogRecord[]>(defaultBlogs);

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

  const featuredBlogs = blogs.slice(0, 3);

  return (
    <section
      className="py-24 border-b"
      style={{ backgroundColor: "#1F1F1F", borderColor: "#2A2A2A" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <SectionHeading
            badge="Stories & Articles"
            title="Latest from the Blog"
            subtitle="Thoughts on morning radio, travel diaries from Rajasthan, and stagecraft insights."
            align="left"
            theme="dark"
          />
          <Link
            href="/blog"
            style={{ color: "#FF5A1F" }}
            className="inline-flex items-center gap-2 text-xs tracking-wider font-bold hover:text-[#FF9F1C] transition-colors uppercase pb-2 border-b-2 border-[#FF5A1F]/30 hover:border-[#FF5A1F]"
          >
            <span>View All Stories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Featured Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBlogs.map((blog, idx) => {
            const blogKey = blog.id || blog._id || `blog-${idx}`;
            const coverSrc = resolveBlogCover(blog);

            return (
              <Link
                key={blogKey}
                href={`/blog/${blog.slug || blogKey}`}
                style={{ backgroundColor: "#222222", borderColor: "#333333" }}
                className="rounded-3xl overflow-hidden border shadow-lg hover:shadow-2xl hover:border-[#FF5A1F]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                {/* Cover Image */}
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden"
                  style={{ backgroundColor: "#171717" }}
                >
                  <Image
                    src={coverSrc}
                    alt={blog.title || "Blog Post"}
                    fill
                    unoptimized={isDynamicImageSrc(coverSrc)}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                <div className="absolute top-3 left-3">
                  <span
                    style={{ backgroundColor: "#FF5A1F", color: "#FFFFFF" }}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-xs"
                  >
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div
                className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4"
                style={{ backgroundColor: "#222222" }}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-medium" style={{ color: "#B5B5B5" }}>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      {formatBlogDate(blog)}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
                      {blog.readTime}
                    </span>
                  </div>

                  <h4
                    style={{ color: "#FFFFFF" }}
                    className="text-lg font-bold group-hover:text-[#FF5A1F] transition-colors leading-snug line-clamp-2"
                  >
                    {blog.title}
                  </h4>

                  <p style={{ color: "#D1D1D1" }} className="text-xs leading-relaxed line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>

                <div
                  className="pt-3 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider"
                  style={{ borderColor: "#333333", color: "#FF5A1F" }}
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
        </div>
      </div>
    </section>
  );
}
