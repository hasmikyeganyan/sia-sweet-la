"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";

const flavors = [
  "Strawberry", "Pistachio", "Mango", "Chocolate",
  "Vanilla", "Raspberry", "Matcha", "Caramel", "Lemon", "Tiramisu",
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
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#EDD5C8" }}
    >
      {/* Background blob */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          right: "-10%",
          width: "min(400px, 80vw)",
          height: "min(400px, 80vw)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(250,246,241,0.4) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 relative">
        {/* Header */}
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.12 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="text-center mb-12 md:mb-16"
        >
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.72rem",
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
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              fontWeight: 600,
              color: "#3D1F1A",
              marginBottom: "1rem",
            }}
          >
            Every <em style={{ fontStyle: "italic", color: "#7A3D30" }}>occasion</em> deserves something sweet
          </motion.h2>
          <motion.div variants={fadeUp} className="mx-auto" style={{ width: "50px", height: "2px", backgroundColor: "#C4A264" }} />
        </motion.div>

        {/* Two columns — stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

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
                fontSize: "clamp(1.5rem, 4vw, 1.75rem)",
                fontWeight: 600,
                color: "#3D1F1A",
                marginBottom: "0.4rem",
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
                marginBottom: "1.5rem",
                opacity: 0.85,
              }}
            >
              Each flavor is carefully crafted to be perfectly balanced.
            </motion.p>
            <motion.div
              variants={stagger}
              className="flex flex-wrap gap-2.5"
            >
              {flavors.map((f) => (
                <motion.span
                  key={f}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05, y: -2 }}
                  style={{
                    display: "inline-block",
                    padding: "0.45rem 1.1rem",
                    backgroundColor: "rgba(250,246,241,0.85)",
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
                fontSize: "clamp(1.5rem, 4vw, 1.75rem)",
                fontWeight: 600,
                color: "#3D1F1A",
                marginBottom: "0.4rem",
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
                marginBottom: "1.5rem",
                opacity: 0.85,
              }}
            >
              No occasion is too big or too small for a sweet gesture.
            </motion.p>
            <motion.div
              variants={stagger}
              className="grid grid-cols-2 gap-2.5"
            >
              {occasions.map((o) => (
                <motion.div
                  key={o.label}
                  variants={fadeUp}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2.5"
                  style={{
                    padding: "0.75rem 0.875rem",
                    backgroundColor: "rgba(250,246,241,0.75)",
                    borderRadius: "0.875rem",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(250,246,241,0.5)",
                  }}
                >
                  <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{o.emoji}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: "0.8rem",
                      color: "#3D1F1A",
                      fontWeight: 400,
                      lineHeight: 1.3,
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
