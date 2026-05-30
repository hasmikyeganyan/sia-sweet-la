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
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF6F1",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        padding: "0 2rem",
      }}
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
              width: "420px",
              height: "420px",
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
              width: "320px",
              height: "320px",
              borderRadius: "45% 55% 40% 60% / 55% 45% 55% 45%",
              background: "radial-gradient(circle, rgba(196,162,100,0.18) 0%, transparent 70%)",
              filter: "blur(50px)",
              pointerEvents: "none",
            }}
          />
          <motion.div
            animate={{ x: [0, 15, 0], y: [0, -30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            style={{
              position: "absolute",
              top: "40%",
              left: "45%",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(245,230,224,0.4) 0%, transparent 70%)",
              filter: "blur(30px)",
              pointerEvents: "none",
            }}
          />
        </>
      )}

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          paddingTop: "72px",
        }}
        className="grid-cols-1 md:grid-cols-2"
      >
        {/* Text */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
        >
          <motion.p
            variants={{
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
            }}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C49A8A",
              marginBottom: "1.25rem",
            }}
          >
            Homemade · Handcrafted · Los Angeles
          </motion.p>

          <motion.h1
            variants={{
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
            }}
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(3rem, 6vw, 5.5rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              color: "#3D1F1A",
              marginBottom: "1.5rem",
            }}
          >
            Made with love,{" "}
            <em style={{ fontStyle: "italic", color: "#C49A8A" }}>crafted</em>{" "}
            with art
          </motion.h1>

          <motion.p
            variants={{
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
            }}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.75,
              color: "#7A3D30",
              opacity: 0.85,
              maxWidth: "460px",
              marginBottom: "2.5rem",
            }}
          >
            Homemade mousse desserts & custom sweets made with care and
            the finest ingredients — for every sweet moment worth celebrating.
          </motion.p>

          <motion.div
            variants={{
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
            }}
            style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}
          >
            <a
              href="https://www.instagram.com/sia.sweet_la/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.9rem 2rem",
                backgroundColor: "#C49A8A",
                color: "#FAF6F1",
                borderRadius: "3rem",
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
                textDecoration: "none",
                transition: "background-color 0.25s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#7A3D30";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C49A8A";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
              }}
            >
              <InstagramIcon /> Order on Instagram
            </a>
            <button
              onClick={() => {
                document.querySelector("#desserts")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.9rem 2rem",
                backgroundColor: "transparent",
                color: "#3D1F1A",
                border: "1.5px solid #C49A8A",
                borderRadius: "3rem",
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
                cursor: "pointer",
                transition: "border-color 0.25s ease, color 0.25s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#7A3D30";
                (e.currentTarget as HTMLButtonElement).style.color = "#7A3D30";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#C49A8A";
                (e.currentTarget as HTMLButtonElement).style.color = "#3D1F1A";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
              }}
            >
              View Desserts
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 1, transition: { duration: 0.8, delay: 0.4, ease } },
            }}
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid rgba(196, 154, 138, 0.25)",
            }}
          >
            {[
              { num: "100%", label: "Homemade" },
              { num: "∞", label: "Made with Love" },
              { num: "LA", label: "Based in LA" },
            ].map((s) => (
              <div key={s.label}>
                <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.75rem", fontWeight: 600, color: "#C49A8A", lineHeight: 1 }}>{s.num}</p>
                <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "0.75rem", color: "#7A3D30", marginTop: "0.25rem", opacity: 0.8 }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          style={{ position: "relative" }}
          className="hidden md:block"
        >
          <div
            style={{
              position: "relative",
              borderRadius: "40% 60% 50% 50% / 40% 40% 60% 60%",
              overflow: "hidden",
              aspectRatio: "4/5",
              boxShadow: "0 30px 80px rgba(61,31,26,0.15)",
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

          {/* Floating accent card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              bottom: "12%",
              left: "-8%",
              backgroundColor: "#FAF6F1",
              borderRadius: "1.25rem",
              padding: "1rem 1.5rem",
              boxShadow: "0 12px 40px rgba(61,31,26,0.12)",
              border: "1px solid rgba(196,154,138,0.25)",
            }}
          >
            <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.1rem", fontWeight: 600, color: "#3D1F1A" }}>
              Custom Orders
            </p>
            <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "0.75rem", color: "#C49A8A", marginTop: "0.2rem" }}>
              via Instagram DM
            </p>
          </motion.div>

          {/* Gold dot accent */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{
              position: "absolute",
              top: "8%",
              right: "-4%",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #C4A264 0%, #E2C98A 60%, transparent 100%)",
              opacity: 0.5,
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1.5px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, #C49A8A)",
          }}
        />
      </motion.div>
    </section>
  );
}
