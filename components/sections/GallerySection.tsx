"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, scaleIn, viewportConfig } from "@/lib/animations";

const images = [
  { src: "/images/g1.jpg", alt: "Sia Sweet LA creation", span: 2 },
  { src: "/images/sia.sweet_la_1766554973_3794460591524689038_72979488630.jpg", alt: "Homemade mousse", span: 1 },
  { src: "/images/sia.sweet_la_1768104904_3807462360974741991_72979488630.jpg", alt: "Bento cake", span: 1 },
  { src: "/images/sia.sweet_la_1771281468_3834109089950115486_72979488630.jpg", alt: "Custom dessert", span: 1 },
  { src: "/images/sia.sweet_la_1771305841_3834313626040222499_72979488630.jpg", alt: "Birthday sweet", span: 2 },
  { src: "/images/sia.sweet_la_1772087961_3840874367580497308_72979488630.jpg", alt: "Love note dessert", span: 1 },
  { src: "/images/sia.sweet_la_1773684709_3854265274598384837_72979488630.jpg", alt: "Elegant mousse", span: 1 },
  { src: "/images/sia.sweet_la_1775459473_3869156430829931621_72979488630.jpg", alt: "Themed creation", span: 1 },
  { src: "/images/sia.sweet_la_1775459473_3869156452841657827_72979488630.jpg", alt: "Sweet surprise", span: 2 },
  { src: "/images/sia.sweet_la_1775535902_3869794728157983434_72979488630.jpg", alt: "Handcrafted sweet", span: 1 },
  { src: "/images/sia.sweet_la_1775713969_3871286967518433314_72979488630.jpg", alt: "Mousse dessert", span: 1 },
  { src: "/images/sia.sweet_la_1776398937_3877037579183082387_72979488630.jpg", alt: "Custom order", span: 1 },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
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
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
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
            From Our Kitchen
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
            A Glimpse of{" "}
            <em style={{ fontStyle: "italic", color: "#C49A8A" }}>sweetness</em>
          </motion.h2>
          <motion.div variants={fadeUp} style={{ width: "50px", height: "2px", backgroundColor: "#C4A264", margin: "0 auto" }} />
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridAutoFlow: "dense",
            gap: "1rem",
          }}
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.35 }}
              style={{
                position: "relative",
                borderRadius: "1rem",
                overflow: "hidden",
                gridColumn: img.span === 2 ? "span 2" : "span 1",
                aspectRatio: img.span === 2 ? "16/9" : "1/1",
                boxShadow: "0 4px 20px rgba(61,31,26,0.08)",
                cursor: "pointer",
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
              />
              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, rgba(122,61,48,0.35) 0%, rgba(196,154,138,0.2) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <p style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "1.1rem",
                  fontStyle: "italic",
                  color: "#FAF6F1",
                  textShadow: "0 1px 8px rgba(0,0,0,0.2)",
                  letterSpacing: "0.05em",
                }}>
                  {img.alt}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram CTA */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <a
            href="https://www.instagram.com/sia.sweet_la/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "#C49A8A",
              textDecoration: "none",
              letterSpacing: "0.06em",
              borderBottom: "1px solid rgba(196,154,138,0.5)",
              paddingBottom: "2px",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#7A3D30")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#C49A8A")}
          >
            See more on @sia.sweet_la →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
