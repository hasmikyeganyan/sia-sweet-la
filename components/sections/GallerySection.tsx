"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, scaleIn, viewportConfig } from "@/lib/animations";

const images = [
  { src: "/images/g1.jpg", alt: "Sia Sweet LA creation", spanDesktop: 2 },
  { src: "/images/sia.sweet_la_1766554973_3794460591524689038_72979488630.jpg", alt: "Homemade mousse", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1768104904_3807462360974741991_72979488630.jpg", alt: "Bento cake", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1771281468_3834109089950115486_72979488630.jpg", alt: "Custom dessert", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1771305841_3834313626040222499_72979488630.jpg", alt: "Birthday sweet", spanDesktop: 2 },
  { src: "/images/sia.sweet_la_1772087961_3840874367580497308_72979488630.jpg", alt: "Love note dessert", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1773684709_3854265274598384837_72979488630.jpg", alt: "Elegant mousse", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1775459473_3869156430829931621_72979488630.jpg", alt: "Themed creation", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1775459473_3869156452841657827_72979488630.jpg", alt: "Sweet surprise", spanDesktop: 2 },
  { src: "/images/sia.sweet_la_1775535902_3869794728157983434_72979488630.jpg", alt: "Handcrafted sweet", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1775713969_3871286967518433314_72979488630.jpg", alt: "Mousse dessert", spanDesktop: 1 },
  { src: "/images/sia.sweet_la_1776398937_3877037579183082387_72979488630.jpg", alt: "Custom order", spanDesktop: 1 },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-20 md:py-32"
      style={{ backgroundColor: "#FAF6F1" }}
    >
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.12 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="text-center mb-10 md:mb-14"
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
            From Our Kitchen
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
            A Glimpse of{" "}
            <em style={{ fontStyle: "italic", color: "#C49A8A" }}>sweetness</em>
          </motion.h2>
          <motion.div variants={fadeUp} className="mx-auto" style={{ width: "50px", height: "2px", backgroundColor: "#C4A264" }} />
        </motion.div>

        {/* Mobile grid: 2 equal columns, no spans */}
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.06 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="grid md:hidden grid-cols-2 gap-2.5"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              style={{
                position: "relative",
                borderRadius: "0.75rem",
                overflow: "hidden",
                aspectRatio: "1/1",
                boxShadow: "0 4px 16px rgba(61,31,26,0.08)",
              }}
            >
              <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover" }} />
            </motion.div>
          ))}
        </motion.div>

        {/* Desktop grid: 3 cols with span-2 wide items */}
        <motion.div
          variants={{ animate: { transition: { staggerChildren: 0.06 } } }}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="hidden md:grid"
          style={{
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
                gridColumn: img.spanDesktop === 2 ? "span 2" : "span 1",
                aspectRatio: img.spanDesktop === 2 ? "16/9" : "1/1",
                boxShadow: "0 4px 20px rgba(61,31,26,0.08)",
                cursor: "pointer",
              }}
            >
              <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover", transition: "transform 0.6s ease" }} />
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
                }}>
                  {img.alt}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram link */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="text-center mt-10"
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
