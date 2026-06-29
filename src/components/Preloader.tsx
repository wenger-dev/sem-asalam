"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Increment progress counter
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    // Fade out preloader after completion
    const timer = setTimeout(() => {
      setShow(false);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "#030712", // Clean dark loader
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 99999,
          }}
        >
          {/* Circular abstract background glow */}
          <div 
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255, 107, 0, 0.08) 0%, rgba(3, 7, 18, 0) 70%)",
              zIndex: 1
            }}
          />

          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center" }}>
            {/* Logo Container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                transition: { duration: 0.8, ease: "easeOut" }
              }}
              style={{ position: "relative", width: "180px", height: "180px", marginBottom: "32px" }}
            >
              <Image
                src="/logo.png"
                alt="SEM-ASALAM Logo"
                fill
                priority
                style={{ objectFit: "contain" }}
              />
            </motion.div>

            {/* Label and Progress Bar */}
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.9 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "14px",
                fontWeight: 600,
                color: "#9CA3AF",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "24px",
              }}
            >
              SEM-ASALAM DESIGN
            </motion.h2>

            {/* Premium Loader Progress Bar */}
            <div
              style={{
                width: "200px",
                height: "3px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                borderRadius: "9999px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <motion.div
                style={{
                  height: "100%",
                  backgroundColor: "var(--color-orange)",
                  width: `${progress}%`,
                }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Counter */}
            <motion.span
              style={{
                marginTop: "12px",
                fontFamily: "var(--font-ui)",
                fontSize: "12px",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              {progress}%
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
