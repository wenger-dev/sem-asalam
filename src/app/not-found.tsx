"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 84px)",
        backgroundColor: "#030712", // Pure dark backdrop
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 24px",
      }}
    >
      {/* Dynamic Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255, 107, 0, 0.12) 0%, rgba(3, 7, 18, 0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "560px" }}>
        {/* Floating 404 code */}
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "120px",
            fontWeight: 800,
            lineHeight: 1,
            background: "linear-gradient(135deg, #FFFFFF 40%, #FF6B00 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "24px",
            letterSpacing: "-0.05em",
          }}
        >
          404
        </motion.h1>

        {/* Supporting Header */}
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "24px",
            fontWeight: 700,
            color: "#FFFFFF",
            marginBottom: "16px",
          }}
        >
          Visual Asset Not Found
        </motion.h2>

        {/* Summary */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 0.8 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            lineHeight: 1.6,
            color: "#9CA3AF",
            marginBottom: "40px",
          }}
        >
          The dynamic case study, blog article, or project parameter you are looking for has been relocated or is yet to be drafted by our creative team.
        </motion.p>

        {/* Home Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Link 
            href="/" 
            className="btn-primary"
            style={{ 
              backgroundColor: "var(--color-orange)", 
              color: "#FFFFFF",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 28px"
            }}
          >
            <Home size={18} />
            Back to Headquarters
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
