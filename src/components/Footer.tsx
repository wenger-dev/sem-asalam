"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className={styles.footer}>
      {/* Top Footer Section */}
      <div className={`${styles.topFooter} container`}>
        {/* Bio Section */}
        <div className={styles.bioColumn}>
          <Link href="/" className={styles.logoLink}>
            <div className={styles.logoWrapper}>
              <Image
                src="/logo.png"
                alt="SEM-ASALAM Logo"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>SEM-ASALAM</span>
              <span className={styles.logoSub}>DESIGN & TECH</span>
            </div>
          </Link>
          <p className={styles.bioText}>
            An award-winning creative design and technology agency based in Kigali, Rwanda. We build digital products, dynamic software, visual brand identities, sustainable landscaping, and high-end workspaces.
          </p>
          <div className={styles.socials}>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>LN <ArrowUpRight size={12} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>TW <ArrowUpRight size={12} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>IG <ArrowUpRight size={12} /></a>
            <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>BE <ArrowUpRight size={12} /></a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className={styles.linksColumn}>
          <h3 className={styles.columnTitle}>Company</h3>
          <ul className={styles.linkList}>
            <li><Link href="/about" className={styles.link}>About Us</Link></li>
            <li><Link href="/projects" className={styles.link}>Our Projects</Link></li>
            <li><Link href="/blog" className={styles.link}>Insights Blog</Link></li>
            <li><Link href="/careers" className={styles.link}>Careers</Link></li>
            <li><Link href="/contact" className={styles.link}>Contact Us</Link></li>
          </ul>
        </div>

        {/* Services Column */}
        <div className={styles.linksColumn}>
          <h3 className={styles.columnTitle}>Our Services</h3>
          <ul className={styles.linkList}>
            <li><Link href="/services#web-dev" className={styles.link}>Web Engineering</Link></li>
            <li><Link href="/services#mobile-dev" className={styles.link}>Mobile Applications</Link></li>
            <li><Link href="/services#branding-design" className={styles.link}>Brand Identity</Link></li>
            <li><Link href="/services#interior-art" className={styles.link}>Interior & Art</Link></li>
            <li><Link href="/services#landscape-design" className={styles.link}>Landscape Architecture</Link></li>
          </ul>
        </div>

        {/* Contact/Newsletter Column */}
        <div className={styles.contactColumn}>
          <h3 className={styles.columnTitle}>Subscribe</h3>
          <p className={styles.newsletterPrompt}>
            Get our latest insights on design, architecture, and tech.
          </p>
          <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className={styles.newsletterInput}
            />
            <button type="submit" className={styles.newsletterSubmit} aria-label="Subscribe to newsletter">
              {subscribed ? "Done" : <Send size={16} />}
            </button>
          </form>
          
          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <MapPin size={16} className={styles.contactIcon} />
              <span>Kigali, Rwanda</span>
            </div>
            <div className={styles.contactItem}>
              <Phone size={16} className={styles.contactIcon} />
              <span>+250 790 552 790 / +250 780 063 942</span>
            </div>
            <div className={styles.contactItem}>
              <Mail size={16} className={styles.contactIcon} />
              <span>sem.asalamdesignltd@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className={styles.bottomFooter}>
        <div className={`${styles.bottomFooterContainer} container`}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} SEM-ASALAM DESIGN LTD. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/privacy" className={styles.legalLink}>Privacy Policy</Link>
            <span className={styles.divider}>•</span>
            <Link href="/terms" className={styles.legalLink}>Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
