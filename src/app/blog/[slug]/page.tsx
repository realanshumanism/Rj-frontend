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
import { blogPosts } from "@/data/blogs";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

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
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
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
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 850px"
            />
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
            {post.tags.map((tag) => (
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
                href="/contact"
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
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="bg-[#222222] rounded-2xl overflow-hidden border border-[#333333] shadow-md hover:border-[#FF5A1F]/50 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#171717] overflow-hidden">
                    <Image
                      src={related.coverImage}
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
