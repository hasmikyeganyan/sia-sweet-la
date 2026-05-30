"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const ease: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

export default function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "#FAF6F1" }}
    >
      {/* Floating blobs */}
      {!reduced && (
        <>
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: "10%",
              right: "5%",
              width: "min(420px, 80vw)",
              height: "min(420px, 80vw)",
              borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%",
              background: "radial-gradient(circle, rgba(237,213,200,0.55) 0%, rgba(245,230,224,0.25) 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }}
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 25, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            style={{
              position: "absolute",
              bottom: "15%",
              left: "2%",
              width: "min(320px, 70vw)",
              height: "min(320px, 70vw)",
              borderRadius: "45% 55% 40% 60% / 55% 45% 55% 45%",
              background: "radial-gradient(circle, rgba(196,162,100,0.18) 0%, transparent 70%)",
              filter: "blur(50px)",
              pointerEvents: "none",
            }}
          />
        </>
      )}

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 pb-16 md:pt-20 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center min-h-[calc(100vh-5rem)]">

          {/* Text */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
            className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1 pb-8 md:pb-0"
          >
            <motion.p
              variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.72rem",
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C49A8A",
                marginBottom: "1rem",
              }}
            >
              Homemade · Handcrafted · Los Angeles
            </motion.p>

            <motion.h1
              variants={{ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(2.6rem, 8vw, 5.5rem)",
                fontWeight: 600,
                lineHeight: 1.1,
                color: "#3D1F1A",
                marginBottom: "1.25rem",
              }}
            >
              Made with love,{" "}
              <em style={{ fontStyle: "italic", color: "#C49A8A" }}>crafted</em>{" "}
              with art
            </motion.h1>

            <motion.p
              variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "#7A3D30",
                opacity: 0.85,
                maxWidth: "460px",
                marginBottom: "2rem",
              }}
            >
              Homemade mousse desserts & custom sweets made with care and
              the finest ingredients — for every sweet moment worth celebrating.
            </motion.p>

            <motion.div
              variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <a
                href="https://www.instagram.com/sia.sweet_la/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
                style={{
                  padding: "0.85rem 1.75rem",
                  backgroundColor: "#C49A8A",
                  color: "#FAF6F1",
                  borderRadius: "3rem",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  transition: "background-color 0.25s ease",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#7A3D30")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C49A8A")}
              >
                <InstagramIcon /> Order on Instagram
              </a>
              <button
                onClick={() => document.querySelector("#desserts")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center"
                style={{
                  padding: "0.85rem 1.75rem",
                  backgroundColor: "transparent",
                  color: "#3D1F1A",
                  border: "1.5px solid #C49A8A",
                  borderRadius: "3rem",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "border-color 0.25s ease, color 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#7A3D30";
                  (e.currentTarget as HTMLButtonElement).style.color = "#7A3D30";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#C49A8A";
                  (e.currentTarget as HTMLButtonElement).style.color = "#3D1F1A";
                }}
              >
                View Desserts
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={{ initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.8, delay: 0.4, ease } } }}
              className="flex gap-6 sm:gap-10 mt-8 pt-6 w-full sm:w-auto justify-center md:justify-start"
              style={{ borderTop: "1px solid rgba(196, 154, 138, 0.25)" }}
            >
              {[
                { num: "100%", label: "Homemade" },
                { num: "∞", label: "Made with Love" },
                { num: "LA", label: "Based in LA" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.6rem", fontWeight: 600, color: "#C49A8A", lineHeight: 1 }}>{s.num}</p>
                  <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "0.7rem", color: "#7A3D30", marginTop: "0.25rem", opacity: 0.8 }}>{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image — shown on mobile too, smaller */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative flex justify-center order-1 md:order-2 pt-4 md:pt-0"
          >
            <div className="relative w-full max-w-[260px] sm:max-w-[340px] md:max-w-full mx-auto">
              <div
                style={{
                  position: "relative",
                  borderRadius: "40% 60% 50% 50% / 40% 40% 60% 60%",
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  boxShadow: "0 20px 60px rgba(61,31,26,0.15)",
                }}
              >
                <Image
                  src="/images/main.jpg"
                  alt="Sia Sweet LA homemade mousse desserts"
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>

              {/* Floating accent card — desktop only */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute"
                style={{
                  bottom: "12%",
                  left: "-6%",
                  backgroundColor: "#FAF6F1",
                  borderRadius: "1.25rem",
                  padding: "0.85rem 1.25rem",
                  boxShadow: "0 12px 40px rgba(61,31,26,0.12)",
                  border: "1px solid rgba(196,154,138,0.25)",
                }}
              >
                <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1rem", fontWeight: 600, color: "#3D1F1A" }}>
                  Custom Orders
                </p>
                <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "0.7rem", color: "#C49A8A", marginTop: "0.15rem" }}>
                  via Instagram DM
                </p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: "1.5px", height: "40px", background: "linear-gradient(to bottom, transparent, #C49A8A)" }}
        />
      </motion.div>
    </section>
  );
}
