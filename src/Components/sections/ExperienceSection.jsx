import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import FlowingMenu from "../FlowingMenu";
import ExperienceModal from "../Projects/ExperienceModal";
import { supabase } from "../../lib/supabaseClient";

const ExperienceSection = () => {
  const [experiences, setExperiences] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState(null);

  useEffect(() => {
    if (!supabase) return;
    const fetchExperiences = async () => {
      const { data, error } = await supabase
        .from("experiences")
        .select("*")
        .order("order_index", { ascending: true });

      if (!error && data) setExperiences(data);
    };

    fetchExperiences();
  }, []);

  const experienceItems = experiences.map((exp) => ({
    link: exp.has_modal ? "#" : exp.link || "#",
    text: `${exp.year}${exp.end_year ? ` - ${exp.end_year}` : ""} — ${exp.title}`,
    description: exp.description,
    onClick: exp.has_modal ? () => setSelectedExperience(exp) : undefined,
  }));

  if (!experienceItems.length) return null;

  return (
    <section id="experience" tabIndex={-1} className="border-t border-line bg-bg text-ink transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 transition-colors duration-300">
        <motion.p
          className="font-display italic text-accent text-lg md:text-xl mb-4 transition-colors duration-300"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.7, once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          Career
        </motion.p>
        <motion.h2
          className="font-display text-ink text-4xl md:text-6xl leading-[1.1] tracking-tight mb-16 transition-colors duration-300"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          viewport={{ once: false, amount: 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          Experience<span className="italic text-accent">.</span>
        </motion.h2>

        <motion.div
          className="border border-line"
          style={{
            height: `${experienceItems.length * 100}px`,
          }}
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <FlowingMenu
            items={experienceItems}
            speed={15}
            textColor="hsl(var(--ink))"
            bgColor="transparent"
            marqueeBgColor="hsl(var(--accent))"
            marqueeTextColor="hsl(var(--bg))"
            borderColor="hsl(var(--line))"
          />
        </motion.div>
      </div>

      <ExperienceModal experience={selectedExperience} onClose={() => setSelectedExperience(null)} />
    </section>
  );
};

export default ExperienceSection;
