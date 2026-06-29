"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/lib/data";
import styles from "./page.module.css";

const categories = ["All", "Websites", "Mobile Apps", "Branding", "Interior Design", "Landscape Design", "Print Design"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? projectsData
    : projectsData.filter(project => project.category === activeFilter);

  return (
    <div className={styles.portfolioPage}>
      <div className={`${styles.intro} container`}>
        <span className={styles.sectionSubtitle}>Our Work</span>
        <h1 className={styles.title}>Visual Case Studies</h1>
        <p className={styles.desc}>
          Explore how we combine tech, visual identity systems, structural workspaces, and green landscape designs to deliver premium corporate results.
        </p>
      </div>

      <div className="container">
        {/* Filter tags */}
        <div className={styles.filterTabs}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`${styles.filterTab} ${activeFilter === category ? styles.activeFilterTab : ""}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project grid with animations */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={styles.projectCard}
              >
                <Link href={`/projects/${project.id}`}>
                  <div className={styles.projectImageWrapper}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className={styles.projectOverlay} />
                  <div className={styles.projectContent}>
                    <span className={styles.projectTag}>{project.category}</span>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <span className={styles.projectLink}>
                      Read Case Study
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
