import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Calendar, Building2, Tag } from "lucide-react";
import { projectsData } from "@/lib/data";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  // Find index for prev/next project navigation
  const currentIndex = projectsData.findIndex((p) => p.id === id);
  const prevProject = projectsData[currentIndex - 1] || null;
  const nextProject = projectsData[currentIndex + 1] || null;

  return (
    <div className={styles.projectDetailPage}>
      <div className="container">
        {/* Back Button */}
        <Link href="/projects" className={styles.backBtn}>
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Header Metadata Section */}
        <header className={styles.header}>
          <span className={styles.categoryTag}>{project.category}</span>
          <h1 className={styles.title}>{project.title}</h1>

          <div className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Client</span>
              <span className={styles.metaVal}>
                <Building2 size={14} style={{ marginRight: "6px", display: "inline", verticalAlign: "middle" }} />
                {project.client}
              </span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Location</span>
              <span className={styles.metaVal}>
                <MapPin size={14} style={{ marginRight: "6px", display: "inline", verticalAlign: "middle" }} />
                {project.location}
              </span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Completion Year</span>
              <span className={styles.metaVal}>
                <Calendar size={14} style={{ marginRight: "6px", display: "inline", verticalAlign: "middle" }} />
                {project.year}
              </span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Domain</span>
              <span className={styles.metaVal}>
                <Tag size={14} style={{ marginRight: "6px", display: "inline", verticalAlign: "middle" }} />
                {project.category}
              </span>
            </div>
          </div>
        </header>

        {/* Large Cover Image */}
        <div className={styles.coverImageWrapper}>
          <Image
            src={project.image}
            alt={`${project.title} Case Study Cover`}
            fill
            priority
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Main Content Layout */}
        <div className={styles.contentGrid}>
          {/* Detailed Explanations */}
          <div className={styles.textSection}>
            <div className={styles.textBlock}>
              <h2 className={styles.sectionTitle}>Project Brief & Challenge</h2>
              <p className={styles.textVal}>{project.challenge}</p>
            </div>

            <div className={styles.textBlock}>
              <h2 className={styles.sectionTitle}>Our Solution & Approach</h2>
              <p className={styles.textVal}>{project.solution}</p>
            </div>

            <div className={styles.textBlock}>
              <h2 className={styles.sectionTitle}>Strategic Results</h2>
              <p className={styles.textVal}>{project.results}</p>
            </div>
          </div>

          {/* Sidebar Metrics and Services */}
          <div className={styles.sidebar}>
            {/* Impact Metrics Card */}
            <div className={styles.metricsCard}>
              <h3 className={styles.sidebarTitle}>Key Performance Indicators</h3>
              <div className={styles.metricsGrid}>
                {project.metrics.map((metric, i) => (
                  <div key={i} className={styles.metricItem}>
                    <span className={styles.metricVal}>{metric.value}</span>
                    <span className={styles.metricLabel}>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Services Rendered Card */}
            <div className={styles.servicesCard}>
              <h3 className={styles.sidebarTitle}>Services Rendered</h3>
              <ul className={styles.serviceList}>
                {project.services.map((service, i) => (
                  <li key={i} className={styles.serviceItem}>
                    <CheckCircle2 size={16} className={styles.checkIcon} />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Project Image Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className={styles.gallery}>
            <h2 className={styles.sectionTitle} style={{ marginBottom: "32px" }}>Case Study Gallery</h2>
            <div className={styles.galleryGrid}>
              {project.gallery.map((imgUrl, idx) => (
                <div key={idx} className={styles.galleryImageWrapper}>
                  <Image
                    src={imgUrl}
                    alt={`${project.title} Gallery Image ${idx + 1}`}
                    fill
                    loading="lazy"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Lower Navigation Footer */}
        <nav className={styles.projectNav}>
          {prevProject ? (
            <Link href={`/projects/${prevProject.id}`} className={styles.navLink}>
              <span className={styles.navLabel}>Previous Project</span>
              <span className={styles.navVal}>
                <ArrowLeft size={16} />
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link href={`/projects/${nextProject.id}`} className={styles.navLink} style={{ alignItems: "flex-end" }}>
              <span className={styles.navLabel}>Next Project</span>
              <span className={styles.navVal}>
                {nextProject.title}
                <ArrowLeft size={16} style={{ transform: "rotate(180deg)" }} />
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
