import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import { blogData } from "@/lib/data";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return blogData.map((post) => ({
    id: post.id,
  }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = blogData.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <div className={styles.blogDetailPage}>
      <div className="container">
        {/* Back Button */}
        <Link href="/blog" className={styles.backBtn}>
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        {/* Header Metadata */}
        <header className={styles.header}>
          <span className={styles.category}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.meta}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <User size={14} />
              {post.author}
            </span>
            <span>•</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Calendar size={14} />
              {post.date}
            </span>
            <span>•</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>
        </header>

        {/* Large Cover Image */}
        <div className={styles.coverImageWrapper}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Main Body Article Content */}
        <article className={styles.content}>
          <p>{post.content}</p>
          <p>
            As design paradigms continue to shift in East Africa, agencies must maintain an innovative edge. Integrating tactile printing with digital layouts, biophilic interior systems with green landscape architecture, and Next.js applications with headless CMS infrastructure represents the future of local and international creative industries.
          </p>
          <p>
            At SEM-ASALAM, we prioritize this standard on every project we execute. We establish consistent brand identities across software dashboards, print assets, corporate physical boards, and outdoor campuses, helping businesses in Rwanda project trust and attract high-value corporate partners.
          </p>
        </article>

        {/* Author Bio Section */}
        <div className={styles.authorSection}>
          <div className={styles.avatarWrapper}>
            <Image
              src={
                post.author.includes("Mugisha")
                  ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
                  : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
              }
              alt={post.author}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className={styles.authorDetails}>
            <h4 className={styles.authorName}>{post.author}</h4>
            <p className={styles.authorBio}>
              Senior consultant at SEM-ASALAM DESIGN LTD. Leading creative strategy and structural engineering initiatives for corporate accounts across Kigali and East Africa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
