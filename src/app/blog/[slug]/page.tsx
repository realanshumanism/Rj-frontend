import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Tag
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts as defaultBlogs } from "@/data/blogs";
import { API_BASE_URL, BlogRecord } from "@/lib/api";
import { isDynamicImageSrc } from "@/lib/imageUpload";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return defaultBlogs.map((post) => ({
    slug: post.slug,
  }));
}

function resolveCover(post: BlogRecord): string {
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

function formatDate(post: BlogRecord): string {
  const raw = post.publishedDate || post.date || post.createdAt;
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return String(raw);
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

async function fetchBlogFromBackend(slug: string): Promise<{ post: BlogRecord | null; related: BlogRecord[] }> {
  try {
    const [postRes, listRes] = await Promise.all([
      fetch(`${API_BASE_URL}/blogs/${encodeURIComponent(slug)}`, { cache: "no-store" }),
      fetch(`${API_BASE_URL}/blogs`, { cache: "no-store" }),
    ]);

    const postJson = postRes.ok ? ((await postRes.json()) as { success?: boolean; data?: BlogRecord }) : null;
    const listJson = listRes.ok ? ((await listRes.json()) as { success?: boolean; data?: BlogRecord[] }) : null;

    if (postJson?.success && postJson.data) {
      const allPosts = listJson?.success && Array.isArray(listJson.data) ? listJson.data : defaultBlogs;
      const related = allPosts
        .filter((p) => p.slug !== postJson.data!.slug)
        .slice(0, 3);
      return { post: postJson.data, related };
    }
  } catch {
    // Fallback to bundled data if backend is unreachable during static build
  }

  const fallbackPost = defaultBlogs.find((p) => p.slug === slug) || null;
  const fallbackRelated = fallbackPost
    ? defaultBlogs.filter((p) => p.id !== fallbackPost.id).slice(0, 3)
    : [];
  return { post: fallbackPost, related: fallbackRelated };
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const { post, related: relatedPosts } = await fetchBlogFromBackend(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#171717] text-white">
        {/* ================================================== */}
        {/* ARTICLE HERO BANNER (DARK CHARCOAL)                */}
        {/* ================================================== */}
        <section className="bg-[#171717] text-white pt-28 sm:pt-36 pb-12 sm:pb-16 border-b border-[#2A2A2A]">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-2 text-xs text-[#888888] font-bold uppercase tracking-wider mb-6">
              <Link href="/" className="hover:text-[#FF5A1F] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-[#FF5A1F] transition-colors">
                Blog
              </Link>
              <span>/</span>
              <span className="text-[#FF5A1F] truncate max-w-xs">{post.category}</span>
            </div>

            {/* Category Pill & Read Time */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#FF5A1F] text-white">
                {post.category}
              </span>
              <span className="text-xs text-[#D1D1D1] flex items-center gap-1 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#FF5A1F]" />
                {formatDate(post)}
              </span>
              <span className="text-[#444444]">•</span>
              <span className="text-xs text-[#D1D1D1] flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
                {post.readTime}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-6 sm:mb-8">
              {post.title}
            </h1>

            {/* Author Byline */}
            <div className="flex items-center gap-3 pt-4 border-t border-[#2A2A2A]">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#222222] shrink-0 border-2 border-[#FF5A1F]">
                <Image
                  src="/rj.jpg"
                  alt="RJ Anshuman"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  {post.author}
                </p>
                <p className="text-xs text-[#FF9F1C] font-medium">
                  Radio Host at 92.7 BIG FM • Stage Anchor • Storyteller
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* ARTICLE BODY (DARK EDITORIAL CANVAS)               */}
        {/* ================================================== */}
        <article className="max-w-4xl mx-auto px-6 md:px-8 py-16">
          {/* Featured Hero Image */}
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-[#333333] bg-[#222222] mb-12">
            {(() => {
              const heroCover = resolveCover(post);
              return (
                <Image
                  src={heroCover}
                  alt={post.title}
                  fill
                  priority
                  unoptimized={isDynamicImageSrc(heroCover)}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 850px"
                />
              );
            })()}
          </div>

          {/* Article Excerpt Callout */}
          <div className="p-6 md:p-8 rounded-2xl bg-[#222222] border-l-4 border-[#FF5A1F] text-[#D1D1D1] text-base md:text-lg font-medium leading-relaxed my-8 shadow-md border border-[#333333]">
            {post.excerpt}
          </div>

          {/* Article Content Paragraphs */}
          <div className="space-y-6 text-[#D1D1D1] leading-relaxed text-base md:text-lg font-normal">
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-8 mt-12 border-t border-[#333333] flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-[#FF5A1F] mr-1" />
            {(post.tags || []).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[#222222] border border-[#333333] text-xs font-medium text-[#D1D1D1]"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Box */}
          <div className="mt-12 p-6 md:p-8 rounded-3xl bg-[#222222] border border-[#333333] shadow-lg flex flex-col sm:flex-row gap-6 items-center">
            <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#171717] shrink-0 border-2 border-[#FF5A1F]">
              <Image
                src="/rj.jpg"
                alt="RJ Anshuman"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left flex-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#FF5A1F]">
                About the Author
              </span>
              <h4 className="text-xl font-black text-white">
                RJ Anshuman (Anshuman Dwivedi)
              </h4>
              <p className="text-xs text-[#D1D1D1] leading-relaxed">
                Radio Jockey on 92.7 BIG FM Udaipur hosting &ldquo;Big Chai&rdquo;. Also commanding live concert stages, wedding sangeets, and travel blogging across Rajasthan.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact#booking-form"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#e04a13] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-[#FF5A1F]/30"
              >
                Book RJ
              </Link>
            </div>
          </div>

          {/* Back to Blogs CTA */}
          <div className="pt-8 flex justify-between items-center text-xs font-bold uppercase tracking-wider">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#D1D1D1] hover:text-[#FF5A1F] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all stories</span>
            </Link>
          </div>
        </article>

        {/* ================================================== */}
        {/* RELATED STORIES (DEEP CHARCOAL BAND)               */}
        {/* ================================================== */}
        <section className="bg-[#1F1F1F] text-white py-20 border-t border-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-12 text-center">
              <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
                Continue Reading
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-1">
                Related Stories & Insights
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related, idx) => (
                <Link
                  key={related.id || related._id || `rel-${idx}`}
                  href={`/blog/${related.slug}`}
                  className="bg-[#222222] rounded-2xl overflow-hidden border border-[#333333] shadow-md hover:border-[#FF5A1F]/50 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#171717] overflow-hidden">
                    <Image
                      src={resolveCover(related)}
                      alt={related.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FF5A1F] text-white">
                        {related.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h4 className="text-base font-bold text-white group-hover:text-[#FF5A1F] transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <p className="text-xs text-[#D1D1D1] line-clamp-2 leading-relaxed">
                      {related.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
