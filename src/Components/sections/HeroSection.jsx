import { useEffect, useState } from "react";
import { Button } from "../Button/Button";
import ShuffleText from "../ShuffleText";
import { supabase } from "../../lib/supabaseClient";

const HeroSection = () => {
  const [cvUrl, setCvUrl] = useState("");

  useEffect(() => {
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

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="flex flex-col justify-center min-h-[90vh] max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40"
    >
      <p className="font-display italic text-accent text-lg md:text-xl mb-6 transition-colors duration-300">
        Hello, I&apos;m
      </p>

      <h1 className="font-display text-ink text-5xl sm:text-6xl md:text-8xl leading-[1.05] tracking-tight transition-colors duration-300">
        <ShuffleText text="Reyno Nawfal" duration={1000} />
        <br />
        <ShuffleText text="Ghaisan" duration={1000} delay={500} className="italic text-accent" />
      </h1>

      <p className="text-muted text-base md:text-lg max-w-xl mt-8 leading-relaxed transition-colors duration-300">
        A fresh Software Engineering graduate from SMK 2 Purwakarta, all in
        on AI. I love building websites, exploring AI and LLMs, and making
        content — from AI content generators to YouTube Shorts. Always
        learning, always shipping.
      </p>

      <div className="flex flex-wrap gap-4 mt-12">
        <Button onClick={scrollToContact}>Contact Me</Button>
        {cvUrl && (
          <Button variant="outline" cv={cvUrl}>
            Download CV
          </Button>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
