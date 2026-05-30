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

function DessertCard({ d }: { d: typeof desserts[0] }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.3 }}
      style={{
        backgroundColor: "#FAF6F1",
        borderRadius: "1.5rem",
        overflow: "hidden",
        boxShadow: "0 6px 30px rgba(61,31,26,0.08)",
        border: "1px solid rgba(196,154,138,0.15)",
      }}
    >
      <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
        <Image
          src={d.image}
          alt={d.title}
          fill
          style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
          className="hover:scale-105"
        />
        <div
          style={{
            position: "absolute",
            top: "0.75rem",
            left: "0.75rem",
            backgroundColor: "rgba(250,246,241,0.92)",
            backdropFilter: "blur(8px)",
            borderRadius: "2rem",
            padding: "0.25rem 0.75rem",
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.65rem",
            fontWeight: 500,
            letterSpacing: "0.08em",
            color: "#C49A8A",
            border: "1px solid rgba(196,154,138,0.3)",
          }}
        >
          {d.tag}
        </div>
      </div>

      <div style={{ padding: "1.25rem" }}>
        <h3
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "#3D1F1A",
            marginBottom: "0.5rem",
          }}
        >
          {d.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.85rem",
            lineHeight: 1.7,
            color: "#2A2020",
            opacity: 0.75,
            marginBottom: "1rem",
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
            fontSize: "0.78rem",
            fontWeight: 500,
            color: "#C49A8A",
            textDecoration: "none",
            letterSpacing: "0.05em",
            borderBottom: "1px solid rgba(196,154,138,0.4)",
            paddingBottom: "1px",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#7A3D30")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#C49A8A")}
        >
          Order on Instagram →
        </a>
      </div>
    </motion.div>
  );
}

export default function DessertsSection() {
  return (
    <section
      id="desserts"
      className="py-20 md:py-32"
      style={{ backgroundColor: "#F5E6E0" }}
    >
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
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
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              fontWeight: 600,
              color: "#3D1F1A",
              marginBottom: "1rem",
            }}
          >
            Our Sweet <em style={{ fontStyle: "italic", color: "#C49A8A" }}>Creations</em>
          </motion.h2>
          <motion.div variants={fadeUp} className="mx-auto" style={{ width: "50px", height: "2px", backgroundColor: "#C4A264" }} />
        </motion.div>

        {/* Cards — 1 col mobile, 2 col sm, 3 col lg */}
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {desserts.map((d) => (
            <DessertCard key={d.title} d={d} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
