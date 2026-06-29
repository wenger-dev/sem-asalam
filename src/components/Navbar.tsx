"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/theme-context";
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} glass-panel`}>
      <div className={`${styles.navContainer} container`}>
        {/* Brand Logo */}
        <Link href="/" className={styles.logoLink}>
          <div className={styles.logoWrapper}>
            <Image
              src="/logo.png"
              alt="SEM-ASALAM DESIGN LTD Logo"
              fill
              priority
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoName}>SEM-ASALAM</span>
            <span className={styles.logoSub}>DESIGN & TECH</span>
          </div>
        </Link>

        {/* Desktop Menu Links */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className={styles.activeIndicator}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Toggle, CTA, Mobile Trigger) */}
        <div className={styles.actions}>
          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className={styles.themeBtn}
            aria-label="Toggle light/dark mode"
            title="Toggle mode"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Primary CTA (Get Quote) */}
          <Link href="/contact?quote=true" className="btn-primary" style={{ padding: "10px 22px", fontSize: "14px" }}>
            Get Quote
            <ArrowRight size={16} style={{ marginLeft: "8px" }} />
          </Link>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={styles.mobileTrigger}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`${styles.mobileDrawer} glass-panel`}
          >
            <div className={styles.mobileLinkList}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileActiveLink : ""}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div style={{ padding: "16px 8px 0" }}>
                <Link href="/contact?quote=true" className="btn-primary" style={{ width: "100%", padding: "12px" }}>
                  Get Quote
                  <ArrowRight size={16} style={{ marginLeft: "8px" }} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
