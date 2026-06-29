"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  ChevronRight, 
  Star, 
  ArrowLeft, 
  Plus, 
  CheckCircle2, 
  Globe, 
  Smartphone, 
  Palette, 
  Layers, 
  Leaf, 
  Printer, 
  Award, 
  TrendingUp, 
  Clock, 
  Sparkles 
} from "lucide-react";
import { servicesData, projectsData, testimonialsData, faqsData } from "@/lib/data";
import styles from "./page.module.css";

// Dynamic Lucide Icon Mapper
const iconMap: { [key: string]: any } = {
  Globe: Globe,
  Smartphone: Smartphone,
  Palette: Palette,
  Layers: Layers,
  Leaf: Leaf,
  Printer: Printer,
};

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const filteredProjects = activeFilter === "All" 
    ? projectsData 
    : projectsData.filter(project => project.category === activeFilter);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.circleGlow1} />
          <div className={styles.circleGlow2} />
          <motion.div 
            animate={{ 
              rotate: [0, 360],
              transition: { duration: 25, repeat: Infinity, ease: "linear" } 
            }}
            className={`${styles.geometricShape} ${styles.shape1}`} 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              transition: { duration: 8, repeat: Infinity, ease: "easeInOut" } 
            }}
            className={`${styles.geometricShape} ${styles.shape2}`} 
          />
        </div>

        <div className={`${styles.heroContainer} container`}>
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={styles.heroLeft}
          >
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              Creative Agency Kigali
            </div>
            
            <h1 className={styles.heroTitle}>
              Designing Ideas.<br />
              <span className="gradient-text">Building Solutions.</span>
            </h1>

            <p className={styles.heroText}>
              Helping businesses grow through creative design, state-of-the-art technology, high-end architecture, and innovative digital solutions.
            </p>

            <div className={styles.heroButtons}>
              <Link href="/contact" className="btn-primary">
                Get Started
                <ArrowRight size={18} style={{ marginLeft: "8px" }} />
              </Link>
              <Link href="/projects" className="btn-secondary">
                View Our Work
              </Link>
            </div>

            {/* Floating Quick Stats */}
            <div className={styles.heroStats}>
              <div className={styles.heroStatItem}>
                <span className={styles.heroStatNumber}>50+</span>
                <span className={styles.heroStatLabel}>Corporate Clients</span>
              </div>
              <div className={styles.heroStatItem}>
                <span className={styles.heroStatNumber}>150+</span>
                <span className={styles.heroStatLabel}>Projects Completed</span>
              </div>
              <div className={styles.heroStatItem}>
                <span className={styles.heroStatNumber}>98%</span>
                <span className={styles.heroStatLabel}>Satisfaction Rate</span>
              </div>
              <div className={styles.heroStatItem}>
                <span className={styles.heroStatNumber}>5+</span>
                <span className={styles.heroStatLabel}>Industry Awards</span>
              </div>
            </div>
          </motion.div>

          {/* Right Collage Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className={styles.heroRight}
          >
            <div className={styles.collageWrapper}>
              {/* Primary Office Image */}
              <div className={styles.collageBase}>
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop"
                  alt="Corporate Workspace Design"
                  fill
                  priority
                  style={{ objectFit: "cover" }}
                />
              </div>
              
              {/* Mobile Mockup Collage */}
              <motion.div 
                className={styles.collageFloating1}
                animate={{ 
                  y: [-6, 6, -6],
                  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } 
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=400&auto=format&fit=crop"
                  alt="Mobile Banking UI"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </motion.div>

              {/* Branding/Basalt Landscape Collage */}
              <motion.div 
                className={styles.collageFloating2}
                animate={{ 
                  y: [6, -6, 6],
                  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } 
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1561070791-26c113006238?q=80&w=400&auto=format&fit=crop"
                  alt="Packaging Mockup"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </motion.div>

              {/* Achievement Floating Badge */}
              <motion.div 
                className={`${styles.floatingCard} glass-panel`}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <div className={styles.floatingIcon}>
                  <Sparkles size={20} />
                </div>
                <div className={styles.floatingText}>
                  <span className={styles.floatingTitle}>Premium Service</span>
                  <span className={styles.floatingSubtitle}>Quality Assured</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className={styles.trust}>
        <div className="container">
          <p className={styles.trustTitle}>Trusted by businesses across Rwanda</p>
          <div className={styles.logoGrid}>
            <span className={styles.clientLogo}>BANK OF KIGALI</span>
            <span className={styles.clientLogo}>RDB RWANDA</span>
            <span className={styles.clientLogo}>I&M BANK</span>
            <span className={styles.clientLogo}>MTN RWANDA</span>
            <span className={styles.clientLogo}>INZOVU RESORTS</span>
            <span className={styles.clientLogo}>HARAMBEE PAY</span>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className={styles.about}>
        <div className={`${styles.aboutGrid} container`}>
          {/* Images Grid */}
          <div className={styles.aboutLeft}>
            <div className={styles.aboutImageWrapper}>
              <Image
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop"
                alt="SEM-ASALAM Office Kigali"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            
            <motion.div 
              className={styles.experienceBadge}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className={styles.expNumber}>5+</span>
              <span className={styles.expLabel}>Years of Excellence</span>
            </motion.div>
          </div>

          {/* Details Column */}
          <div className={styles.aboutRight}>
            <span className={styles.sectionSubtitle}>Who We Are</span>
            <h2 className={styles.aboutTitle}>Designing Ideas. Building Solutions.</h2>
            <p className={styles.aboutText}>
              SEM-ASALAM DESIGN LTD is a Kigali-based multi-disciplinary creative agency. We bridge the gap between digital technology and spatial aesthetics, serving corporate clients in Rwanda and globally.
            </p>

            <div className={styles.valueItems}>
              <div className={styles.valueItem}>
                <div className={styles.valueDot}>
                  <CheckCircle2 size={16} />
                </div>
                <div className={styles.valueText}>
                  <h4 className={styles.valueTitle}>Trust & Credibility</h4>
                  <p className={styles.valueDesc}>Over 150 projects successfully delivered with compliance and absolute visual perfection.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <div className={styles.valueDot}>
                  <CheckCircle2 size={16} />
                </div>
                <div className={styles.valueText}>
                  <h4 className={styles.valueTitle}>Bespoke Engineering</h4>
                  <p className={styles.valueDesc}>No templates. Every website, layout, and building draft is built from scratch for your goals.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <div className={styles.valueDot}>
                  <CheckCircle2 size={16} />
                </div>
                <div className={styles.valueText}>
                  <h4 className={styles.valueTitle}>Multidisciplinary Edge</h4>
                  <p className={styles.valueDesc}>We design your office spaces and align your mobile applications, branding, and printing cohesive.</p>
                </div>
              </div>
            </div>

            <Link href="/about" className="btn-secondary" style={{ alignSelf: "flex-start" }}>
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className={styles.services} id="services">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Core Services</span>
            <h2 className={styles.sectionTitle}>Bespoke Creative Solutions</h2>
            <p className={styles.sectionDesc}>We deliver world-class executions across multiple disciplines, from web engineering to organic landscaping.</p>
          </div>

          <div className={styles.servicesGrid}>
            {servicesData.map((service, idx) => {
              const IconComp = iconMap[service.iconName];
              return (
                <motion.div
                  key={service.id}
                  className={styles.serviceCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className={styles.serviceIconWrapper}>
                    {IconComp && <IconComp size={24} />}
                  </div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.shortDescription}</p>
                  <Link href={`/services#${service.id}`} className={styles.serviceLink}>
                    Learn More
                    <ChevronRight size={16} className={styles.serviceLinkIcon} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO GRID SECTION */}
      <section className={styles.portfolio}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Work</span>
            <h2 className={styles.sectionTitle}>Featured Projects</h2>
            <p className={styles.sectionDesc}>Explore our catalog of digital engineering, luxury interiors, and organic landscape architectures.</p>
          </div>

          {/* Filter Categories */}
          <div className={styles.filterTabs}>
            {["All", "Websites", "Mobile Apps", "Branding", "Interior Design", "Landscape Design", "Print Design"].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`${styles.filterTab} ${activeFilter === filter ? styles.activeFilterTab : ""}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <motion.div layout className={styles.projectsGrid}>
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
                        View Case Study
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className={styles.whyChoose}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle} style={{ color: "var(--color-orange)" }}>Our Standards</span>
            <h2 className={styles.sectionTitle} style={{ color: "#FFFFFF" }}>Why Partner with Us?</h2>
            <p className={styles.sectionDesc} style={{ color: "rgba(255, 255, 255, 0.5)" }}>We set the benchmark for quality, sustainability, and creative engineering.</p>
          </div>

          <div className={styles.whyGrid}>
            <div className={styles.whyCard}>
              <div className={styles.whyIcon}>
                <Award size={24} />
              </div>
              <h3 className={styles.whyTitle}>Creative & Innovative</h3>
              <p className={styles.whyDesc}>We merge art directives with coding methodologies to build visual systems that immediately establish industry authority.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.whyIcon}>
                <Clock size={24} />
              </div>
              <h3 className={styles.whyTitle}>On-Time Delivery</h3>
              <p className={styles.whyDesc}>Strict sprints, weekly standups, and structured progress dashboards ensure milestones are checked on schedule.</p>
            </div>

            <div className={styles.whyCard}>
              <div className={styles.whyIcon}>
                <TrendingUp size={24} />
              </div>
              <h3 className={styles.whyTitle}>Lighthouse Performance</h3>
              <p className={styles.whyDesc}>We compile native static sites and lightweight visual models targeting 95+ performance and absolute accessibility.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROCESS SECTION */}
      <section className={styles.process}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Methodology</span>
            <h2 className={styles.sectionTitle}>Our Working Process</h2>
            <p className={styles.sectionDesc}>How we collaborate to transform your conceptual parameters into premium visual systems.</p>
          </div>

          <div className={styles.processTimeline}>
            {[
              { step: "01", title: "Discovery", desc: "Consultations, briefs, and scoping." },
              { step: "02", title: "Planning", desc: "Sitemaps, structural drafts, timelines." },
              { step: "03", title: "Design", desc: "Pixel-perfect screens & 3D space renders." },
              { step: "04", title: "Develop", desc: "Next.js engineering & masonry layouts." },
              { step: "05", title: "Test", desc: "Lighthouse optimization & quality audits." },
              { step: "06", title: "Launch", desc: "Domain configurations & delivery." },
              { step: "07", title: "Support", desc: "Scalable modifications & checkups." }
            ].map((phase, idx) => (
              <motion.div 
                key={phase.step}
                className={styles.processStep}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className={styles.processNode}>{phase.step}</div>
                <h4 className={styles.processStepTitle}>{phase.title}</h4>
                <p className={styles.processStepDesc}>{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Success Stories</span>
            <h2 className={styles.sectionTitle}>What Our Clients Say</h2>
            <p className={styles.sectionDesc}>Direct reviews from our corporate project partners in Kigali and beyond.</p>
          </div>

          <div className={styles.testimonialSlider}>
            <AnimatePresence mode="wait">
              {testimonialsData.map((test, idx) => {
                if (idx !== activeTestimonial) return null;
                return (
                  <motion.div
                    key={test.id}
                    className={styles.testimonialCard}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={styles.quoteCard}>
                      <p className={styles.quoteText}>"{test.quote}"</p>
                      <div className={styles.stars}>
                        {[...Array(test.rating)].map((_, i) => (
                          <Star key={i} size={16} fill="currentColor" />
                        ))}
                      </div>
                    </div>

                    <div className={styles.authorInfo}>
                      <div className={styles.avatarWrapper}>
                        <Image
                          src={test.avatar}
                          alt={test.name}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div className={styles.authorDetails}>
                        <h4 className={styles.authorName}>{test.name}</h4>
                        <p className={styles.authorRole}>{test.role}, {test.company}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className={styles.sliderControls}>
            <button onClick={prevTestimonial} className={styles.sliderArrow} aria-label="Previous Testimonial">
              <ArrowLeft size={18} />
            </button>
            <button onClick={nextTestimonial} className={styles.sliderArrow} aria-label="Next Testimonial">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className={styles.faq}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>FAQ</span>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <p className={styles.sectionDesc}>Everything you need to know about our workflow, project budgets, and delivery timelines.</p>
          </div>

          <div className={styles.faqList}>
            {faqsData.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`${styles.faqItem} ${isOpen ? styles.faqActive : ""}`}
                >
                  <button 
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className={styles.faqTrigger}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.faqQuestion}>{faq.question}</span>
                    <Plus size={20} className={styles.faqIcon} />
                  </button>
                  <div 
                    className={styles.faqContent}
                    style={{ height: isOpen ? "auto" : 0 }}
                  >
                    <div className={styles.faqAnswer}>
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION SECTION */}
      <section className={styles.cta}>
        <div className={styles.ctaBackground} />
        <div className={`${styles.ctaContainer} container`}>
          <h2 className={styles.ctaTitle}>Let's Turn Your Ideas Into Reality.</h2>
          <p className={styles.ctaText}>
            Get a premium corporate design and state-of-the-art software systems tailored to attract high-value corporate partners.
          </p>
          <Link href="/contact" className="btn-primary styles.ctaBtn">
            Work With Us
            <ArrowRight size={18} style={{ marginLeft: "10px" }} />
          </Link>
        </div>
      </section>
    </>
  );
}
