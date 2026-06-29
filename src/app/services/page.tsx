"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { servicesData } from "@/lib/data";
import styles from "./page.module.css";

const imagePlaceholders: { [key: string]: string } = {
  "web-dev": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
  "mobile-dev": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop",
  "branding-design": "https://images.unsplash.com/photo-1561070791-26c113006238?q=80&w=600&auto=format&fit=crop",
  "interior-art": "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
  "landscape-design": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop",
  "printing-services": "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=600&auto=format&fit=crop"
};

export default function ServicesPage() {
  return (
    <div className={styles.servicesPage}>
      {/* Intro section */}
      <div className={`${styles.intro} container`}>
        <span className={styles.sectionSubtitle}>Our Scope</span>
        <h1 className={styles.title}>Multidisciplinary Services</h1>
        <p className={styles.desc}>
          Explore how we combine custom engineering pipelines with physical architectures to help your business project authority and Attract elite partners.
        </p>
      </div>

      <div className="container">
        <div className={styles.list}>
          {servicesData.map((service, idx) => {
            const imgPlaceholder = imagePlaceholders[service.id] || "/pictures/web-dev-service.jpg";
            const isEven = idx % 2 === 1;

            return (
              <section 
                key={service.id} 
                id={service.id} 
                className={styles.serviceSection}
              >
                <div className={styles.serviceGrid}>
                  {/* Image Column */}
                  <div 
                    className={styles.imageWrapper}
                    style={{ order: isEven ? 2 : 1 }}
                  >
                    <Image
                      src={imgPlaceholder}
                      alt={service.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  {/* Text Details Column */}
                  <div 
                    className={styles.textContent}
                    style={{ order: isEven ? 1 : 2 }}
                  >
                    <h2 className={styles.serviceTitle}>{service.title}</h2>
                    <p className={styles.detailedDesc}>{service.detailedDescription}</p>

                    <h3 className={styles.featuresTitle}>Core Capability Checklists</h3>
                    <div className={styles.featuresGrid}>
                      {service.features.map((feature, i) => (
                        <div key={i} className={styles.featureItem}>
                          <CheckCircle2 size={16} className={styles.checkIcon} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link href={`/contact?quote=true&service=${service.id}`} className="btn-primary" style={{ alignSelf: "flex-start" }}>
                      Inquire About {service.title}
                      <ArrowRight size={16} style={{ marginLeft: "8px" }} />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
