"use client";

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Desserts", href: "#desserts" },
  { label: "Gallery", href: "#gallery" },
  { label: "Flavors", href: "#flavors" },
  { label: "Why Us", href: "#why-us" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      style={{
        backgroundColor: "#3D1F1A",
        color: "#EDD5C8",
        padding: "4rem 2rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "3rem",
          marginBottom: "3rem",
        }}
      >
        {/* Brand */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "1.75rem",
              fontWeight: 600,
              color: "#FAF6F1",
              marginBottom: "0.75rem",
              letterSpacing: "0.04em",
            }}
          >
            Sia Sweet <span style={{ color: "#C4A264" }}>LA</span>
          </p>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.875rem",
              lineHeight: 1.7,
              color: "#C49A8A",
              maxWidth: "220px",
            }}
          >
            Homemade mousse desserts & custom sweets, made with love in Los Angeles.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#C4A264",
              marginBottom: "1.25rem",
            }}
          >
            Navigate
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "0.875rem",
                  color: "#EDD5C8",
                  textAlign: "left",
                  padding: 0,
                  opacity: 0.8,
                  transition: "opacity 0.2s ease, color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                  (e.currentTarget as HTMLButtonElement).style.color = "#C4A264";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "0.8";
                  (e.currentTarget as HTMLButtonElement).style.color = "#EDD5C8";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Social */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#C4A264",
              marginBottom: "1.25rem",
            }}
          >
            Follow & Order
          </p>
          <a
            href="https://www.instagram.com/sia.sweet_la/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#EDD5C8",
              textDecoration: "none",
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.875rem",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#C4A264")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#EDD5C8")}
          >
            <InstagramIcon />
            @sia.sweet_la
          </a>
          <p
            style={{
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.8rem",
              color: "#C49A8A",
              marginTop: "1rem",
              lineHeight: 1.6,
            }}
          >
            DM us to place your order.<br />We ship & deliver in LA.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid rgba(196, 154, 138, 0.2)", paddingTop: "1.5rem", textAlign: "center" }}>
        {/* Listed on Hayashat button */}
        <div style={{ marginBottom: "1.25rem" }}>
          <a
            href="https://hayashat.com/business/sia-sweets-biz-14030"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.55rem 1.25rem",
              border: "1px solid rgba(196,162,100,0.4)",
              borderRadius: "2rem",
              fontFamily: "var(--font-dm-sans), sans-serif",
              fontSize: "0.78rem",
              fontWeight: 500,
              color: "#C4A264",
              textDecoration: "none",
              letterSpacing: "0.05em",
              transition: "border-color 0.2s ease, background-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "#C4A264";
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(196,162,100,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(196,162,100,0.4)";
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" />
            </svg>
            Listed on Hayashat
          </a>
        </div>

        <p
          style={{
            fontFamily: "var(--font-dm-sans), sans-serif",
            fontSize: "0.8rem",
            color: "#C49A8A",
            opacity: 0.7,
          }}
        >
          © {new Date().getFullYear()} Sia Sweet LA. Made with love in Los Angeles. · Made by{" "}
          <a
            href="https://hayashat.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#C4A264", textDecoration: "underline", textUnderlineOffset: "3px", cursor: "pointer" }}
          >hayashat</a>
        </p>
      </div>
    </footer>
  );
}
