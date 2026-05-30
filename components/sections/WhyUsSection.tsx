"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Package, Gift, Leaf } from "lucide-react";
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";

const reasons = [
  {
    icon: Leaf,
    title: "100% Homemade",
    description: "Every dessert is made from scratch in our kitchen — no preservatives, no shortcuts. Just pure, honest ingredients.",
  },
  {
    icon: Sparkles,
    title: "Beautiful Design",
    description: "We believe a dessert should be as stunning to look at as it is to taste. Every detail is thoughtfully crafted.",
  },
  {
    icon: Heart,
    title: "Made With Love",
    description: "Our passion for sweets shows in every bite. We pour genuine care and warmth into everything we create.",
  },
  {
    icon: Package,
    title: "Elegant Packaging",
    description: "Your order arrives beautifully wrapped — ready to gift, photograph, or impress without any extra effort.",
  },
  {
    icon: Gift,
    title: "Perfect for Gifting",
    description: "A Sia Sweet creation makes an unforgettable gift for any person and any occasion — no wrapping stress required.",
  },
];

export default function WhyUsSection() {
  return (
    <section
      id="why-us"
      style={{
        backgroundColor: "#FAF6F1",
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
            Why Sia Sweet LA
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
            The sweetest{" "}
            <em style={{ fontStyle: "italic", color: "#C49A8A" }}>difference</em>
          </motion.h2>
          <motion.div variants={fadeUp} style={{ width: "50px", height: "2px", backgroundColor: "#C4A264", margin: "0 auto 1.5rem" }} />
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "1rem",
              color: "#2A2020",
              opacity: 0.75,
              maxWidth: "500px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            We don&apos;t just make desserts — we create experiences that leave a lasting impression.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                style={{
                  padding: "2rem 1.5rem",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "1.5rem",
                  border: "1px solid rgba(196,154,138,0.15)",
                  boxShadow: "0 4px 20px rgba(61,31,26,0.05)",
                  textAlign: "center",
                  cursor: "default",
                }}
              >
                {/* Icon circle */}
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    backgroundColor: "#F5E6E0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem",
                  }}
                >
                  <Icon size={22} color="#C49A8A" strokeWidth={1.5} />
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#3D1F1A",
                    marginBottom: "0.6rem",
                  }}
                >
                  {r.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    color: "#2A2020",
                    opacity: 0.72,
                  }}
                >
                  {r.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
