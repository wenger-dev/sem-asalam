"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { blogData } from "@/lib/data";
import styles from "./page.module.css";

export default function BlogPage() {
  return (
    <div className={styles.blogPage}>
      <div className={`${styles.intro} container`}>
        <span className={styles.sectionSubtitle}>Insights & Trends</span>
        <h1 className={styles.title}>Agency Blog</h1>
        <p className={styles.desc}>
          Discover deep dives written by our software engineers, visual designers, and spatial architects outlining modern workflows, local building practices, and digital trends.
        </p>
      </div>

      <div className="container">
        <div className={styles.grid}>
          {blogData.map((post, idx) => (
            <motion.article
              key={post.id}
              className={styles.blogCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.content}>
                <span className={styles.tag}>{post.category}</span>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                
                <div className={styles.meta}>
                  <span>By {post.author}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <p className={styles.excerpt}>{post.excerpt}</p>

                <Link href={`/blog/${post.id}`} className={styles.link}>
                  Read Article
                  <ChevronRight size={16} className={styles.linkIcon} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
