"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";

const desserts = [
  {
    title: "Mousse Desserts",
    description: "Silky, airy mousse cups in seasonal flavors — light, delicate, and unforgettable.",
    image: "/images/sia.sweet_la_1759721299_3737135581999728522_72979488630.jpg",
    tag: "Signature",
  },
  {
    title: "Bento Cakes",
    description: "Miniature cakes packed with personality — perfect for gifting and celebrating.",
    image: "/images/sia.sweet_la_1761019808_3748028267291887875_72979488630.jpg",
    tag: "Trending",
  },
  {
    title: "Birthday Desserts",
    description: "Custom-themed sweets that make every birthday feel extraordinary.",
    image: "/images/sia.sweet_la_1761457220_3751697546117825708_72979488630.jpg",
    tag: "Custom",
  },
  {
    title: "Love Note Surprises",
    description: "Sweet romantic gestures delivered beautifully — say it with dessert.",
    image: "/images/sia.sweet_la_1763970207_3772778010085809386_72979488630.jpg",
    tag: "Romantic",
  },
  {
    title: "Themed Creations",
    description: "Fully custom desserts designed around your event, theme, or vision.",
    image: "/images/sia.sweet_la_1765507188_3785671134982290980_72979488630.jpg",
    tag: "Bespoke",
  },
];

export default function DessertsSection() {
  return (
    <section
      id="desserts"
      style={{
        backgroundColor: "#F5E6E0",
        padding: "8rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
              color: "#C49A8A",
              marginBottom: "0.75rem",
            }}
          >
            What We Create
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
            Our Sweet <em style={{ fontStyle: "italic", color: "#C49A8A" }}>Creations</em>
          </motion.h2>
          <motion.div variants={fadeUp} style={{ width: "50px", height: "2px", backgroundColor: "#C4A264", margin: "0 auto" }} />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
        >
          {[desserts.slice(0, 3), desserts.slice(3)].map((row, rowIdx) => (
            <div
              key={rowIdx}
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))`,
                gap: "1.75rem",
                ...(rowIdx === 1 && {
                  maxWidth: `calc((100% - 1.75rem) / 3 * 2 + 1.75rem)`,
                  margin: "0 auto",
                }),
              }}
            >
              {row.map((d) => (
                <motion.div
                  key={d.title}
                  variants={fadeUp}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    backgroundColor: "#FAF6F1",
                    borderRadius: "1.5rem",
                    overflow: "hidden",
                    boxShadow: "0 6px 30px rgba(61,31,26,0.08)",
                    border: "1px solid rgba(196,154,138,0.15)",
                    cursor: "pointer",
                  }}
                >
                  {/* Image */}
                  <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                    <Image
                      src={d.image}
                      alt={d.title}
                      fill
                      style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                      className="hover:scale-105"
                    />
                    {/* Tag */}
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        left: "1rem",
                        backgroundColor: "rgba(250,246,241,0.92)",
                        backdropFilter: "blur(8px)",
                        borderRadius: "2rem",
                        padding: "0.3rem 0.85rem",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                        fontSize: "0.7rem",
                        fontWeight: 500,
                        letterSpacing: "0.08em",
                        color: "#C49A8A",
                        border: "1px solid rgba(196,154,138,0.3)",
                      }}
                    >
                      {d.tag}
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: "1.5rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: "1.35rem",
                        fontWeight: 600,
                        color: "#3D1F1A",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {d.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-dm-sans), sans-serif",
                        fontSize: "0.875rem",
                        lineHeight: 1.7,
                        color: "#2A2020",
                        opacity: 0.75,
                        marginBottom: "1.25rem",
                      }}
                    >
                      {d.description}
                    </p>
                    <a
                      href="https://www.instagram.com/sia.sweet_la/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "var(--font-dm-sans), sans-serif",
                        fontSize: "0.8rem",
                        fontWeight: 500,
                        color: "#C49A8A",
                        textDecoration: "none",
                        letterSpacing: "0.05em",
                        borderBottom: "1px solid rgba(196,154,138,0.4)",
                        paddingBottom: "1px",
                        transition: "color 0.2s ease, border-color 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "#7A3D30";
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = "#7A3D30";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "#C49A8A";
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(196,154,138,0.4)";
                      }}
                    >
                      Order on Instagram →
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
