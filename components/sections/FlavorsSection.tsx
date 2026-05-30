"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";

const flavors = [
  "Strawberry",
  "Pistachio",
  "Mango",
  "Chocolate",
  "Vanilla",
  "Raspberry",
  "Matcha",
  "Caramel",
  "Lemon",
  "Tiramisu",
];

const occasions = [
  { emoji: "🎂", label: "Birthdays" },
  { emoji: "💝", label: "Valentine's Day" },
  { emoji: "🥂", label: "New Year" },
  { emoji: "💐", label: "Romantic Surprises" },
  { emoji: "🎁", label: "Corporate Gifts" },
  { emoji: "👶", label: "Baby Showers" },
  { emoji: "💍", label: "Weddings" },
  { emoji: "✨", label: "Just Because" },
];

export default function FlavorsSection() {
  return (
    <section
      id="flavors"
      style={{
        backgroundColor: "#EDD5C8",
        padding: "8rem 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Soft background blob */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(250,246,241,0.4) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.12 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#7A3D30",
              marginBottom: "0.75rem",
            }}
          >
            Flavors & Occasions
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              fontWeight: 600,
              color: "#3D1F1A",
              marginBottom: "1rem",
            }}
          >
            Every <em style={{ fontStyle: "italic", color: "#7A3D30" }}>occasion</em> deserves something sweet
          </motion.h2>
          <motion.div variants={fadeUp} style={{ width: "50px", height: "2px", backgroundColor: "#C4A264", margin: "0 auto" }} />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "start",
          }}
          className="grid-cols-1 md:grid-cols-2"
        >
          {/* Flavors */}
          <motion.div
            variants={{ animate: { transition: { staggerChildren: 0.07 } } }}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
          >
            <motion.h3
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "1.75rem",
                fontWeight: 600,
                color: "#3D1F1A",
                marginBottom: "0.5rem",
              }}
            >
              Our Flavors
            </motion.h3>
            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.875rem",
                color: "#7A3D30",
                marginBottom: "1.75rem",
                opacity: 0.85,
              }}
            >
              Each flavor is carefully crafted to be perfectly balanced.
            </motion.p>
            <motion.div
              variants={stagger}
              style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}
            >
              {flavors.map((f) => (
                <motion.span
                  key={f}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05, y: -2 }}
                  style={{
                    display: "inline-block",
                    padding: "0.5rem 1.25rem",
                    backgroundColor: "rgba(250,246,241,0.8)",
                    border: "1px solid rgba(196,154,138,0.3)",
                    borderRadius: "2rem",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "0.85rem",
                    color: "#3D1F1A",
                    cursor: "default",
                    backdropFilter: "blur(8px)",
                    transition: "border-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLSpanElement).style.borderColor = "#C4A264")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLSpanElement).style.borderColor = "rgba(196,154,138,0.3)")}
                >
                  {f}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Occasions */}
          <motion.div
            variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
          >
            <motion.h3
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "1.75rem",
                fontWeight: 600,
                color: "#3D1F1A",
                marginBottom: "0.5rem",
              }}
            >
              Perfect For
            </motion.h3>
            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.875rem",
                color: "#7A3D30",
                marginBottom: "1.75rem",
                opacity: 0.85,
              }}
            >
              No occasion is too big or too small for a sweet gesture.
            </motion.p>
            <motion.div
              variants={stagger}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.85rem",
              }}
            >
              {occasions.map((o) => (
                <motion.div
                  key={o.label}
                  variants={fadeUp}
                  whileHover={{ x: 4 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.85rem 1rem",
                    backgroundColor: "rgba(250,246,241,0.75)",
                    borderRadius: "0.875rem",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(250,246,241,0.5)",
                  }}
                >
                  <span style={{ fontSize: "1.2rem" }}>{o.emoji}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "0.875rem",
                      color: "#3D1F1A",
                      fontWeight: 400,
                    }}
                  >
                    {o.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
