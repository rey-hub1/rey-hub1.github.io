import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import TextAnimateKata from "../../utils/TextAnimateKata";
import { Button } from "../Button/Button";
import GlareHover from "../GlareHover";
import FlowingMenu from "../FlowingMenu";
import ExperienceModal from "../Projects/ExperienceModal";
import { supabase } from "../../lib/supabaseClient";

const fadeInAnim = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};
const fadeInLeftAnim = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
};

const StatBlock = ({ value, label }) => {
  return (
    <div className="border-l-2 border-accent pl-4 md:pl-6 w-[150px] sm:w-[190px] md:w-[200px]">
      <p className="font-display text-3xl md:text-4xl text-ink transition-colors duration-300">
        {value}
      </p>
      <p className="text-muted text-xs md:text-sm uppercase tracking-widest mt-1 transition-colors duration-300">
        {label}
      </p>
    </div>
  );
};

const Img3 = ({ imgSrc = "", className = "", alt = "" }) => {
  if (!imgSrc) return null;
  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`cursor-target border border-line ${className}`}
    />
  );
};

const ButtonSosmed = ({ child, url, className }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`cursor-target flex items-center justify-center gap-2 border-2 border-line text-ink px-4 py-2.5 mt-3 text-[10px] md:text-xs font-display uppercase tracking-widest rounded-none transition-all duration-100 hover:border-accent hover:text-accent shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none ${className}`}
    >
      {child}
    </a>
  );
};

const scrollToProjects = () => {
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
};

const AboutSection = () => {
  const ref1 = useRef(null);
  const { scrollYProgress: scrollYProgress1 } = useScroll({
    target: ref1,
    offset: ["start end", "end start"],
  });
  const bgY1 = useTransform(scrollYProgress1, [0, 1], ["0", "-20%"]);

  const [experiences, setExperiences] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState(null);

  useEffect(() => {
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

  return (
    <section id="about" className="bg-bg text-ink transition-colors duration-300">
      {/* Why Should Me */}
      <motion.div
        ref={ref1}
        style={{ y: bgY1 }}
        className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12"
      >
        {/* KIRI / atas */}
        <div className="hidden md:flex flex-row lg:flex-col gap-6 md:gap-10 xl:gap-12 shrink-0">
          <motion.div
            variants={fadeInLeftAnim}
            initial="initial"
            whileInView="animate"
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ amount: 0.7, once: true }}
          >
            <StatBlock value="2+" label="Years Building" />
          </motion.div>
          <motion.div
            variants={fadeInLeftAnim}
            initial="initial"
            whileInView="animate"
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ amount: 0.7, once: true }}
          >
            <StatBlock value="100%" label="Self-Driven" />
          </motion.div>
          <motion.div
            variants={fadeInLeftAnim}
            initial="initial"
            whileInView="animate"
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ amount: 0.7, once: true }}
          >
            <StatBlock value="No.1" label="Reason: It's Me" />
          </motion.div>
        </div>

        {/* KANAN / Bawah */}
        <div className="flex flex-col justify-center">
          <motion.p
            className="font-display italic text-accent text-lg md:text-xl mb-4 transition-colors duration-300"
            variants={fadeInAnim}
            initial="initial"
            whileInView="animate"
            viewport={{ amount: 0.7, once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            About Me
          </motion.p>
          <motion.h2
            className="font-display text-ink text-4xl md:text-6xl leading-[1.1] tracking-tight mb-6 transition-colors duration-300"
            variants={fadeInAnim}
            initial="initial"
            whileInView="animate"
            viewport={{ amount: 0.7, once: true }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            Why should <span className="italic text-accent">me?</span>
          </motion.h2>
          <TextAnimateKata className="text-muted text-base md:text-lg max-w-xl leading-relaxed transition-colors duration-300">
            Simple. I don&apos;t just write code—I build things that work,
            look good, and ship on time. Design, dev, AI, strategy: I bring
            all of it to the table. While others are still thinking, I&apos;m
            already building. That&apos;s why.
          </TextAnimateKata>

          <div className="mt-10 w-fit">
            <Button onClick={scrollToProjects}>See My Work</Button>
          </div>
        </div>
      </motion.div>

      {/* Who am I */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 border-t border-line transition-colors duration-300">
        <motion.p
          className="font-display italic text-accent text-lg md:text-xl mb-4 transition-colors duration-300"
          variants={fadeInAnim}
          initial="initial"
          whileInView="animate"
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          Personal
        </motion.p>
        <h2 className="font-display text-ink text-4xl md:text-6xl leading-[1.1] tracking-tight mb-12 transition-colors duration-300">
          Who am <span className="italic text-accent">I?</span>
        </h2>

        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 items-start">
          {/* Single Image - desktop */}
          <motion.div
            className="basis-5/12 relative hidden md:block shrink-0"
            initial={{ scale: 1, opacity: 0 }}
            transition={{ type: "spring" }}
            viewport={{ once: false, amount: 0.4 }}
            exit={{ x: "-10vw", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
          >
            <GlareHover width="100%" height="auto" background="transparent" borderRadius="0">
              <Img3
                imgSrc="/images/about1.webp"
                className="w-full h-auto object-contain border-none"
                alt="Reyno Nawfal"
              />
            </GlareHover>
          </motion.div>

          {/* Mobile layout */}
          <div className="md:hidden flex flex-col w-full gap-6">
            <motion.div
              className="w-full"
              initial={{ scale: 1, opacity: 0 }}
              transition={{ type: "spring" }}
              viewport={{ once: false, amount: 0.4 }}
              exit={{ x: "-10vw", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
            >
              <GlareHover width="100%" height="auto" background="transparent" borderRadius="0">
                <Img3
                  imgSrc="/images/about1.webp"
                  className="w-full h-auto object-contain border-none"
                  alt="Reyno Nawfal"
                />
              </GlareHover>
            </motion.div>

            <motion.div
              className="flex flex-col w-full"
              initial={{ scale: 1, x: "10vw", opacity: 0 }}
              transition={{ type: "spring" }}
              viewport={{ once: false, amount: 0.4 }}
              exit={{ x: "-10vw", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
            >
              <h3 className="font-display text-2xl tracking-tight mb-2 transition-colors duration-300">
                Reyno Nawfal Ghaisan
              </h3>
              <p className="text-muted leading-relaxed transition-colors duration-300">
                Hi, I&apos;m Reyno Nawfal Ghaisan — a fresh graduate from SMK 2
                Purwakarta, Indonesia, majoring in Software Engineering. Right
                now I&apos;m all in on AI: building with Python, LLMs, and
                modern web stacks like React, Laravel, and Supabase. I learn
                fast, and once something grabs my attention, I go all-in.
              </p>
              <div className="grid grid-cols-3 gap-3 mt-4">
                <ButtonSosmed
                  child={<><FaInstagram className="text-xl" /> Instagram</>}
                  url="https://www.instagram.com/reyyn23/"
                />
                <ButtonSosmed
                  child={<><FaGithub className="text-xl" /> GitHub</>}
                  url="https://github.com/reyyn23"
                />
                <ButtonSosmed
                  child={<><FaLinkedin className="text-xl" /> LinkedIn</>}
                  url="https://www.linkedin.com/in/reyno-nawfal-ghaisan-7a9b68341/"
                />
              </div>
            </motion.div>
          </div>

          {/* Desktop text + buttons */}
          <motion.div
            className="hidden md:flex flex-col basis-7/12 justify-center"
            initial={{ scale: 1, x: "2vw", opacity: 0 }}
            transition={{ type: "spring" }}
            viewport={{ once: false, amount: 0.4 }}
            exit={{ x: "-2vw", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
          >
            <h3 className="font-display text-3xl tracking-tight mb-4 transition-colors duration-300">
              Reyno Nawfal Ghaisan
            </h3>
            <p className="text-muted leading-relaxed transition-colors duration-300">
              Hi, i&apos;m Reyno Nawfal Ghaisan, a fresh graduate from SMK 2
              Purwakarta, West Java, Indonesia, majoring in Software
              Engineering. These days my main focus is AI — I build with
              Python, work with LLMs, and ship full-stack apps using React,
              Laravel, and Supabase. I&apos;m a fast learner who gets
              obsessive once I lock onto a problem, ambitious about turning
              ideas into real things, and I&apos;d rather build something
              than just talk about it. Let&apos;s build something.
            </p>
            <div className="grid grid-cols-3 gap-3 mt-6">
              <ButtonSosmed
                child={<><FaInstagram className="text-xl" /> Instagram</>}
                url="https://www.instagram.com/reyyn23/"
              />
              <ButtonSosmed
                child={<><FaGithub className="text-xl" /> GitHub</>}
                url="https://github.com/reyyn23"
              />
              <ButtonSosmed
                child={<><FaLinkedin className="text-xl" /> LinkedIn</>}
                url="https://www.linkedin.com/in/reyno-nawfal-ghaisan-7a9b68341/"
              />
            </div>
          </motion.div>
        </div>
      </div>


      {/* Experience */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 border-t border-line transition-colors duration-300">
        <motion.p
          className="font-display italic text-accent text-lg md:text-xl mb-4 transition-colors duration-300"
          variants={fadeInAnim}
          initial="initial"
          whileInView="animate"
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
            height: `${Math.max(experienceItems.length, 1) * 100}px`,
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

export default AboutSection;
