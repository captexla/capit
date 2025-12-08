"use client";
import { useEffect } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function HomePage() {
  useEffect(() => {
    // Set current year for footer
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
  }, []);

  return (
    <div className="page">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="shell navbar-inner">
          <div className="nav-logo">
            <div className="nav-logo-mark"></div>
            <div>CAPIT • Plug Baby Plug</div>
          </div>
          <nav className="nav-links">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#tokenomics" className="nav-link">
              Tokenomics
            </a>
            <a href="#governance" className="nav-link">
              Governance
            </a>
            <a href="#corporate" className="nav-link">
              For ESG Teams
            </a>
            <a href="#faq" className="nav-link">
              FAQ
            </a>
            <a href="#cta" className="nav-cta">
              Launch App
            </a>
          </nav>
          <button className="nav-toggle" aria-label="Menu">
            ☰
          </button>
        </div>
      </header>
      {/* Logo between NAVBAR and HERO */}
      <div className="shell">
        <div className={styles.centerLogoContainer}>
          <Image
            src="/capit_logo_transparent_1024x360.png"
            alt="CAPIT Logo"
            width={384}
            height={135}
          />
        </div>
      </div>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="shell hero-grid">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot"></span>
              BASE • FAIR LAUNCH • NO PRESALE
            </div>
            <h1 className="hero-title">
              <span className="hero-gradient">CAPIT</span> — Plug Baby Plug
            </h1>
            <p className="hero-subtitle">
              A fair-launch meme coin on Base that tracks America’s progress
              plugging methane-leaking wells. Every plugged well mints 750 CAPIT
              into the Treasury — turning real-world environmental action into
              transparent, on-chain culture.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">Buy at Launch</button>
              <button
                className="btn-ghost"
                onClick={() =>
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Read how it works
              </button>
            </div>
            <div className="hero-meta">
              <div className="hero-meta-item">
                <span className="hero-meta-label">Starting Price</span>
                <span className="hero-meta-value"> ~$0.001 per CAPIT</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Initial Liquidity</span>
                <span className="hero-meta-value"> $50,000 on Base</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Launch Type:</span>
                <span className="hero-meta-value"> Fair Launch • No Presale</span>
              </div>
            </div>
          </div>

          <aside className="hero-card" aria-label="Launch snapshot">
            <div className="hero-card-title">Launch Snapshot</div>
            <div className="hero-card-metric">1,405,095,000</div>
            <div className="hero-card-sub">
              Initial CAPIT supply based on 1,873,460 plugged U.S. onshore wells
              as of Dec 1, 2025.
            </div>
            <div className="hero-card-divider"></div>
            <div className="hero-card-row">
              <span>LP at Launch</span>
              <span> 50,000,000 CAPIT + $50,000 USDC</span>
            </div>
            <div className="hero-card-row">
              <span>3% Trading Fee</span>
              <span> • 1% Treasury • 1% CIW • 1% POL</span>
            </div> 
            <div className="hero-card-divider"></div>
            <div className="hero-card-chip">
              <span>Every plugged well → 750 CAPIT → Treasury</span>
            </div>
          </aside>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="shell">
          <div className="section-header">
            <div className="section-kicker">About CAPIT</div>
            <h2 className="section-title">A meme coin tied to real wells being plugged.</h2>
            <p className="section-subtitle">
              CAPIT doesn’t try to be a carbon credit. Instead, it’s a transparent
              scoreboard for America’s methane cleanup — and a cultural gateway to
              a future methane-backed token, VCAP.
            </p>
          </div>

          <div className="about-grid">
            <div>
              <p style={{ fontSize: "0.9rem", color: "var(--text-subtle)" }}>
                Every time a U.S. onshore well is plugged, CAPIT’s ecosystem reacts. Once a month, national plugging data is updated, and the protocol mints{" "}
                <strong>750 CAPIT per newly plugged well</strong> directly into the Treasury Vault.
              </p>

              <ul className={styles.aboutList}>
                <li className={styles.aboutListItem}>
                  <span className={styles.aboutBullet}></span>
                  <span>
                    <strong>Real-world anchor:</strong> CAPIT supply expansion is tied to documented plugged wells, not hype or arbitrary emissions numbers.
                  </span>
                </li>
                <li className={styles.aboutListItem}>
                  <span className={styles.aboutBullet}></span>
                  <span>
                    <strong>No credit claims:</strong> CAPIT is explicitly not a carbon credit. It symbolizes activity, not compliance.
                  </span>
                </li>
                <li className={styles.aboutListItem}>
                  <span className={styles.aboutBullet}></span>
                  <span>
                    <strong>Methodology-agnostic:</strong> If a well is properly plugged, it’s good for the environment. CAPIT keeps the story simple.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="about-card">
            <div style={{ fontWeight: 600, color: "#e5e7eb", marginBottom: "0.25rem" }}>
              How the CAPIT flow works:
            </div>
            <p>
              CAPIT turns well plugging into an on-chain feedback loop that strengthens the ecosystem without flooding circulating supply.
            </p>
            <div className="about-flow">
              <div className="flow-step">
                <span className="flow-step-tag"><strong>Step 1</strong></span>
                <span>: U.S. onshore wells are plugged and recorded.</span>
              </div>
              <div className="flow-step">
                <span className="flow-step-tag"><strong>Step 2</strong></span>
                <span>: Monthly data update calculates new plugged wells.</span>
              </div>
              <div className="flow-step">
                <span className="flow-step-tag"><strong>Step 3</strong></span>
                <span>: Protocol mints 750 CAPIT per new well to the Treasury.</span>
              </div>
              <div className="flow-step">
                <span className="flow-step-tag"><strong>Step 4</strong></span>
                <span>
                  : Treasury growth supports the future VCAP methane-backed token and the credibility of the whole ecosystem.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOKENOMICS */}
      {/* ... Repeat the same conversion pattern for TOKENOMICS, GOVERNANCE, CORPORATE ESG, FAQ, CTA ... */}
      {/* All remaining sections follow the same JSX conversion, removing <html>, <head>, <body> tags */}
    </div>
  );
}
