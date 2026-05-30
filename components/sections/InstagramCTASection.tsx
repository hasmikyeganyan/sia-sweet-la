"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportConfig } from "@/lib/animations";

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

export default function InstagramCTASection() {
  return (
    <section
      className="py-20 md:py-32 px-5 sm:px-8"
      style={{
        backgroundColor: "#3D1F1A",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Background blobs */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,154,138,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          right: "5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,162,100,0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div className="max-w-[700px] mx-auto relative text-center">
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {/* Decorative element */}
          <motion.div
            variants={fadeUp}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 1.25rem",
              border: "1px solid rgba(196,154,138,0.35)",
              borderRadius: "2rem",
              marginBottom: "2rem",
            }}
          >
            <span style={{ fontSize: "0.9rem" }}>🍰</span>
            <span style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C49A8A",
            }}>
              Order on Instagram
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 600,
              lineHeight: 1.1,
              color: "#FAF6F1",
              marginBottom: "1.5rem",
            }}
          >
            Make your sweet moment{" "}
            <em style={{ fontStyle: "italic", color: "#C4A264" }}>unforgettable</em>
          </motion.h2>

          {/* Gold divider */}
          <motion.div
            variants={fadeUp}
            style={{ width: "50px", height: "2px", backgroundColor: "#C4A264", margin: "0 auto 1.75rem" }}
          />

          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.75,
              color: "#EDD5C8",
              opacity: 0.85,
              marginBottom: "2.5rem",
            }}
          >
            Order your custom dessert directly on Instagram — we&apos;d love to create
            something special just for you. Every order is personal, every bite is made with love.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="https://www.instagram.com/sia.sweet_la/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "1rem 2.5rem",
              backgroundColor: "#C49A8A",
              color: "#FAF6F1",
              borderRadius: "3rem",
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.95rem",
              fontWeight: 500,
              letterSpacing: "0.04em",
              textDecoration: "none",
              boxShadow: "0 8px 30px rgba(196,154,138,0.3)",
              transition: "background-color 0.25s ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#7A3D30")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#C49A8A")}
          >
            <InstagramIcon />
            Order on Instagram
          </motion.a>

          {/* Handle hint */}
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.8rem",
              color: "#C49A8A",
              marginTop: "1.5rem",
              opacity: 0.7,
              letterSpacing: "0.05em",
            }}
          >
            @sia.sweet_la
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
