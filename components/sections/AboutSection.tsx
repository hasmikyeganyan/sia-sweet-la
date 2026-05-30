"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, slideLeft, slideRight, viewportConfig } from "@/lib/animations";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-32"
      style={{ backgroundColor: "#FAF6F1" }}
    >
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* Image */}
          <motion.div
            variants={slideLeft}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            className="relative"
          >
            <div
              style={{
                position: "relative",
                borderRadius: "2rem",
                overflow: "hidden",
                aspectRatio: "3/4",
                boxShadow: "0 20px 60px rgba(61,31,26,0.12)",
              }}
            >
              <Image
                src="/images/about.jpg"
                alt="Sia Sweet LA — homemade desserts made with care"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Accent decorations — kept inside bounds */}
            <div
              className="hidden sm:block absolute -z-10"
              style={{
                bottom: "-1.25rem",
                right: "-1.25rem",
                width: "100px",
                height: "100px",
                borderRadius: "1.5rem",
                background: "linear-gradient(135deg, #C4A264 0%, #E2C98A 100%)",
                opacity: 0.3,
              }}
            />
            <div
              className="hidden sm:block absolute -z-10"
              style={{
                top: "-0.75rem",
                left: "-0.75rem",
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                border: "1.5px solid rgba(196,154,138,0.3)",
              }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            className="text-center md:text-left"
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
                marginBottom: "1rem",
              }}
            >
              Our Story
            </motion.p>

            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(2rem, 6vw, 3.5rem)",
                fontWeight: 600,
                lineHeight: 1.15,
                color: "#3D1F1A",
                marginBottom: "0.75rem",
              }}
            >
              Sweet moments,{" "}
              <em style={{ fontStyle: "italic", color: "#C49A8A" }}>made from scratch</em>
            </motion.h2>

            {/* Gold divider */}
            <motion.div
              variants={fadeUp}
              className="mx-auto md:mx-0"
              style={{ width: "50px", height: "2px", backgroundColor: "#C4A264", marginBottom: "1.5rem" }}
            />

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                color: "#2A2020",
                opacity: 0.8,
                marginBottom: "1.25rem",
              }}
            >
              At Sia Sweet LA, every dessert begins with love. We create handcrafted
              mousse desserts, bento cakes, and custom sweets right here in Los Angeles —
              made from scratch with the finest ingredients, no shortcuts, and no compromises.
            </motion.p>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "0.95rem",
                lineHeight: 1.8,
                color: "#2A2020",
                opacity: 0.8,
                marginBottom: "2rem",
              }}
            >
              Whether it&apos;s a birthday surprise, a romantic gift, or a just-because
              treat — we pour our heart into every creation. Beautiful design meets
              incredible flavor, wrapped in elegant packaging ready to impress.
            </motion.p>

            {/* Quote */}
            <motion.blockquote
              variants={slideRight}
              style={{
                borderLeft: "3px solid #C4A264",
                paddingLeft: "1.25rem",
                textAlign: "left",
              }}
            >
              <p style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "1.15rem",
                fontStyle: "italic",
                color: "#7A3D30",
                lineHeight: 1.6,
              }}>
                &ldquo;Every dessert is a little piece of art, made with intention and delivered with joy.&rdquo;
              </p>
            </motion.blockquote>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
