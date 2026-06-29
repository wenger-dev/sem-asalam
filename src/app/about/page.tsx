"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Target, Rocket } from "lucide-react";
import styles from "./page.module.css";

const milestones = [
  {
    year: "2021",
    title: "Agency Foundation",
    desc: "SEM-ASALAM was founded in Kigali, Rwanda with a small team of software developers and branding specialists, delivering high-speed web solutions to local businesses."
  },
  {
    year: "2023",
    title: "Spatial Expansion",
    desc: "Recognizing the connection between branding and physical environments, we introduced spatial design divisions, bringing architectural designers and landscape engineers on board."
  },
  {
    year: "2025",
    title: "Regional Prominence",
    desc: "Completed over 120 client solutions across East Africa, winning regional green architecture titles and launching banking applications with high security frameworks."
  },
  {
    year: "2026 & Beyond",
    title: "Corporate Leadership",
    desc: "Scaling operations into hybrid design models, connecting corporate brands cohesive across Next.js digital platforms, publications, workspaces, and luxury campus landscaping."
  }
];

export default function AboutPage() {
  return (
    <div className={styles.aboutPage}>
      {/* Intro section */}
      <div className={`${styles.intro} container`}>
        <span className={styles.sectionSubtitle}>Learn About Us</span>
        <h1 className={styles.title}>Designing Ideas. Building Solutions.</h1>
        <p className={styles.desc}>
          We are a multidisciplinary agency based in Kigali, Rwanda. We combine digital tech platforms with physical aesthetics to attract high-value corporate partners.
        </p>
      </div>

      <div className="container">
        {/* Mission section */}
        <section className={styles.section}>
          <div className={styles.missionGrid}>
            <div className={styles.missionText}>
              <h2 className={styles.sectionTitle} style={{ marginBottom: "20px" }}>Our Core Mission</h2>
              <p>
                At SEM-ASALAM DESIGN LTD, we believe that brand consistency shouldn't be split. Corporate clients deserve cohesive experiences, whether their customer is scrolling a React dashboard, holding a premium custom bag, entering a luxury office lobby, or walking down a stone garden plaza.
              </p>
              <p>
                Our mission is to engineer high-end corporate identity guidelines that combine website development, native software, tactile printing, premium interior installations, and sustainable landscaping.
              </p>
            </div>
            <div className={styles.imageWrapper}>
              <Image
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=600&auto=format&fit=crop"
                alt="Corporate Workspace"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </section>

        {/* Milestone Timeline section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader} style={{ textAlign: "center" }}>
            <span className={styles.sectionSubtitle}>History</span>
            <h2 className={styles.sectionTitle}>Company Milestones</h2>
          </div>

          <div className={styles.timelineGrid}>
            {milestones.map((milestone, idx) => (
              <motion.div
                key={milestone.year}
                className={styles.timelineItem}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className={styles.timelineNode}>{idx + 1}</div>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{milestone.year}</span>
                  <h3 className={styles.timelineTitle}>{milestone.title}</h3>
                  <p className={styles.timelineDesc}>{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
