import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";
import styles from "./HeroSection.module.css";

const variants = {
  editorial: "Editorial",
  pixel: "Pixel Studio",
  portrait: "Portrait",
};

const socialLinks = [
  { label: "GitHub", href: "https://github.com/reyyn23" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/reyno-nawfal-ghaisan-7a9b68341/" },
  { label: "Instagram", href: "https://www.instagram.com/reyyn23/" },
];

const HeroSection = () => {
  const [params] = useSearchParams();
  const requestedVariant = import.meta.env.DEV ? params.get("hero") : null;
  const showPreview = import.meta.env.DEV && Object.hasOwn(variants, requestedVariant);
  const variant = showPreview ? requestedVariant : "pixel";
  const [cvUrl, setCvUrl] = useState("");

  useEffect(() => {
    if (!supabase) return;
    const fetchCv = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("cv_url")
        .eq("id", 1)
        .single();

      if (!error && data?.cv_url) setCvUrl(data.cv_url);
    };

    fetchCv();
  }, []);

  return (
    <section id="home" tabIndex={-1} className={styles.section} data-hero-variant={variant}>
      {variant === "editorial" && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
        />
      )}
      {showPreview && (
        <nav className={styles.switcher} aria-label="Hero design variations">
          <span className={styles.switcherLabel}>Hero preview</span>
          {Object.entries(variants).map(([key, label]) => {
            const nextParams = new URLSearchParams(params);
            nextParams.set("hero", key);
            return (
              <Link key={key} to={`?${nextParams}`} aria-current={variant === key ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
      )}

      <div className={`${styles.hero}${variant === "pixel" ? " pixel-studio-grid" : ""}`}>
        {variant === "pixel" && (
          <div className={styles.windowBar} aria-hidden="true">
            <span>reyyn23 / portfolio</span>
            <span className={styles.windowControls}><i /><i /><i /></span>
          </div>
        )}

        <header className={styles.heading}>
          <p className={styles.role}>Software Developer</p>
          <h1 className={styles.name}>Reyno Nawfal <span>Ghaisan</span></h1>
        </header>

        <div className={styles.photo}>
          <img src="/images/about1.webp" width={956} height={956} alt="Reyno Nawfal Ghaisan" />
        </div>

        <div className={styles.details}>
          <p className={styles.bio}>
            I studied Software Engineering at SMK 2 Purwakarta and have spent four
            years building for the web. I work with Python, React, Laravel, and
            Supabase, and explore how AI and LLMs can help people create content.
          </p>
          <div className={styles.actions}>
            <a href="#projects" className={styles.primary}>See My Work <span aria-hidden="true">↘</span></a>
            <a href="#contact" className={styles.secondary}>Contact Me</a>
            {cvUrl && (
              <a href={cvUrl} download="Reyno-Nawfal-CV.pdf" rel="noopener" className={styles.secondary}>
                Download CV
              </a>
            )}
          </div>
          <ul className={styles.socials} aria-label="Social profiles">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
