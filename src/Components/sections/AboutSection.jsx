import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { FiPenTool } from "react-icons/fi";
import { IoCodeSlash } from "react-icons/io5";
import {
  FaDev,
  FaGithub,
  FaInstagram,
  FaPython,
  FaStackOverflow,
} from "react-icons/fa";
import { MdOutlineWeb } from "react-icons/md";
import { SiAffinitydesigner } from "react-icons/si";
import TextAnimateKata from "../../utils/TextAnimateKata";
import Lengket from "../../utils/Lengket";
import { Button } from "../Button/Button";

const fadeInAnim = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};
const fadeInLeftAnim = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
};

const Card = ({ icon, title, description }) => {
  return (
    <div className="border border-line bg-surface text-ink p-6 flex flex-col items-center text-center w-[150px] sm:w-[190px] md:w-[280px] transition-colors duration-300">
      <div className="flex items-center justify-center rounded-full p-6 border border-line text-accent mb-4 transition-colors duration-300">
        {icon}
      </div>
      <h2 className="text-base font-semibold mb-2 font-display">{title}</h2>
      <p className="text-muted text-xs transition-colors duration-300">
        {description}
      </p>
    </div>
  );
};

const Img3 = ({ imgSrc = "", className = "", alt = "" }) => {
  return (
    <motion.img
      initial={{ scale: 1, filter: "grayscale(100%)" }}
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`border border-line ${className}`}
      whileHover={{ scale: 1.02, filter: "grayscale(0%)" }}
      transition={{ type: "spring" }}
    />
  );
};

const ButtonSosmed = ({ child, url, className }) => {
  return (
    <button
      className={`flex items-center justify-center gap-2 border border-line text-ink px-4 py-2.5 mt-3 text-sm rounded-full transition-colors duration-300 hover:border-accent hover:text-accent ${className}`}
      onClick={() => {
        window.open(url);
      }}
    >
      {child}
    </button>
  );
};

const scrollToProjects = () => {
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
};

const AboutSection = () => {
  const ref1 = useRef(null);
  const { scrollYProgress: scrollYProgress1 } = useScroll();
  const bgY1 = useTransform(scrollYProgress1, [0, 1], ["0", "-20%"]);

  return (
    <section id="about" className="bg-bg text-ink transition-colors duration-300">
      {/* Why Should Me */}
      <motion.div
        ref={ref1}
        style={{ y: bgY1 }}
        className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12"
      >
        {/* KIRI / atas */}
        <div className="hidden md:flex flex-row lg:flex-col gap-4 md:gap-8 xl:gap-10 shrink-0">
          <motion.div
            variants={fadeInLeftAnim}
            initial="initial"
            whileInView="animate"
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ amount: 0.7, once: true }}
          >
            <Card
              icon={<FiPenTool className="w-7 h-7" />}
              title="Design"
              description="I craft intuitive and visually appealing designs that focus on user experience."
            />
          </motion.div>
          <motion.div
            variants={fadeInLeftAnim}
            initial="initial"
            whileInView="animate"
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ amount: 0.7, once: true }}
          >
            <Card
              icon={<IoCodeSlash className="w-7 h-7" />}
              title="Website Developer"
              description="I build responsive and user-friendly websites, with clean code with great design."
            />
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
            My Skills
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
            I&apos;m not just a developer—I&apos;m a creative problem solver who
            loves exploring AI, web development, and business. I combine technical
            skills with a strategic mindset, always looking for ways to create
            impactful and innovative solutions. Beyond coding, I enjoy making
            engaging content and continuously learning to stay ahead in the
            ever-evolving tech world. Let&apos;s build something great together!
          </TextAnimateKata>

          <Lengket className="mt-10 w-fit">
            <Button onClick={scrollToProjects}>See My Work</Button>
          </Lengket>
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
          {/* Image collage - desktop */}
          <motion.div
            className="basis-5/12 relative h-[320px] lg:h-[420px] hidden md:block shrink-0"
            initial={{ scale: 1, opacity: 0 }}
            transition={{ type: "spring" }}
            viewport={{ once: false, amount: 0.4 }}
            exit={{ x: "-10vw", opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
          >
            <Img3
              imgSrc="/images/about2.jpg"
              className="w-[52%] lg:w-[53%] xl:w-[53%] absolute top-1/4 left-0 object-cover"
              alt="About illustration 2"
            />
            <Img3
              imgSrc="/images/about1.jpg"
              className="w-[55%] lg:w-[53%] xl:w-[50%] absolute bottom-0 right-0 object-cover"
              alt="About illustration 1"
            />
            <Img3
              imgSrc="/images/about3.jpg"
              className="w-[45%] lg:w-[50%] xl:w-[50%] absolute top-0 right-[3%] object-cover"
              alt="About illustration 3"
            />
          </motion.div>

          {/* Mobile layout */}
          <div className="md:hidden flex flex-col w-full">
            <div className="flex justify-between gap-6 items-center mb-6">
              <div className="w-[55%] sm:w-[45%] aspect-square overflow-hidden">
                <Img3
                  imgSrc="/images/aboutme.jpg"
                  className="object-cover w-full h-full"
                  alt="Reyno Nawfal"
                />
              </div>
              <h3 className="font-display text-2xl tracking-tight transition-colors duration-300">
                Reyno Nawfal Ghaisan
              </h3>
            </div>

            <motion.div
              className="flex flex-col w-full"
              initial={{ scale: 1, x: "10vw", opacity: 0 }}
              transition={{ type: "spring" }}
              viewport={{ once: false, amount: 0.4 }}
              exit={{ x: "-10vw", opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
            >
              <p className="text-muted leading-relaxed transition-colors duration-300">
                Hi, I&apos;m Reyno Nawfal Ghaisan, a tech enthusiast and
                aspiring Web Developer from SMK 2 Purwakarta, Indonesia.
                I&apos;m passionate about IT, design, and AI, and believe
                lifelong learning is key in today&apos;s fast-paced digital
                world.
              </p>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <ButtonSosmed
                  child={<><FaInstagram className="text-xl" /> Instagram</>}
                  url="https://www.instagram.com/reyyn23/"
                />
                <ButtonSosmed
                  child={<><FaGithub className="text-xl" /> GitHub</>}
                  url="https://www.instagram.com/reyyn23/"
                />
                <ButtonSosmed
                  child={<><FaStackOverflow className="text-xl" /> Overflow</>}
                  url="https://www.instagram.com/reyyn23/"
                />
                <ButtonSosmed
                  child={<><FaDev className="text-xl" /> Dev</>}
                  url="https://www.instagram.com/reyyn23/"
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
              Hi, i&apos;m Reyno Nawfal Ghaisan, a tech enthusiast and aspiring
              Web Developer. I am currently studying at Smk 2 Purwakarta, West
              Java, Indonesia, majoring in software engineering. My passion and
              curiosity in the IT field are very big. Outside of the coding
              world, I find myself deeply immersed in the design field, and the
              fascinating world of AI. I believe that in today&apos;s fast-paced
              digital landscape, being a lifelong learner is not only an option,
              but a necessity. Let&apos;s continue to grow in this very fast era
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6 max-w-sm">
              <ButtonSosmed
                child={<><FaInstagram className="text-xl" /> Instagram</>}
                url="https://www.instagram.com/reyyn23/"
              />
              <ButtonSosmed
                child={<><FaGithub className="text-xl" /> GitHub</>}
                url="https://www.instagram.com/reyyn23/"
              />
              <ButtonSosmed
                child={<><FaStackOverflow className="text-xl" /> Overflow</>}
                url="https://www.instagram.com/reyyn23/"
              />
              <ButtonSosmed
                child={<><FaDev className="text-xl" /> Dev</>}
                url="https://www.instagram.com/reyyn23/"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Skills */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 border-t border-line transition-colors duration-300">
        <p className="font-display italic text-accent text-lg md:text-xl mb-4 transition-colors duration-300">
          Capabilities
        </p>
        <h2 className="font-display text-ink text-4xl md:text-6xl leading-[1.1] tracking-tight mb-4 transition-colors duration-300">
          Skills
        </h2>
        <p className="text-muted max-w-xl leading-relaxed transition-colors duration-300">
          Some skills that I have mastered to provide high quality solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          <div className="flex flex-col gap-3 items-start border border-line p-6 transition-colors duration-300">
            <MdOutlineWeb className="text-accent" size="2em" />
            <p className="font-display text-lg tracking-tight transition-colors duration-300">
              Front End Developer
            </p>
          </div>
          <div className="flex flex-col gap-3 items-start border border-line p-6 transition-colors duration-300">
            <FaPython className="text-accent" size="2em" />
            <p className="font-display text-lg tracking-tight transition-colors duration-300">
              Python
            </p>
          </div>
          <div className="flex flex-col gap-3 items-start border border-line p-6 transition-colors duration-300">
            <SiAffinitydesigner className="text-accent" size="2em" />
            <p className="font-display text-lg tracking-tight transition-colors duration-300">
              Design UI &amp; UX
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
          <div>
            <h3 className="font-display text-xl tracking-tight mb-1 transition-colors duration-300">
              Language / Library / Framework
            </h3>
            <div className="h-px w-12 bg-accent mb-6"></div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
              {[
                "HTML",
                "CSS",
                "Python",
                "Javascript",
                "Bootstrap",
                "Tailwind",
                "React",
                "Jquery",
                "Php",
                "Framer",
              ].map((item) => (
                <li
                  key={item}
                  className="text-muted hover:text-accent cursor-default transition-colors duration-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl tracking-tight mb-1 transition-colors duration-300">
              Software / Tools
            </h3>
            <div className="h-px w-12 bg-accent mb-6"></div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
              {[
                "Visual Studio Code",
                "Intelij",
                "Figma",
                "Canva",
                "Capcut",
                "Adobe After Effect",
                "Adobe Photoshop",
                "Postman",
              ].map((item) => (
                <li
                  key={item}
                  className="text-muted hover:text-accent cursor-default transition-colors duration-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-40 border-t border-line transition-colors duration-300">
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

        <motion.ul
          className="flex flex-col"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <li className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-2 md:gap-8 py-8 border-t border-line transition-colors duration-300">
            <time className="font-display italic text-accent text-lg transition-colors duration-300">
              2023
            </time>
            <div>
              <h3 className="font-display text-xl tracking-tight mb-2 transition-colors duration-300">
                Jasa Infrografis
              </h3>
              <p className="text-muted leading-relaxed transition-colors duration-300">
                Menjualkan Jasa membuat infografis kepada siswa sekolahan
              </p>
            </div>
          </li>
          <li className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-2 md:gap-8 py-8 border-t border-b border-line transition-colors duration-300">
            <time className="font-display italic text-accent text-lg transition-colors duration-300">
              2024
            </time>
            <div>
              <h3 className="font-display text-xl tracking-tight mb-2 transition-colors duration-300">
                E-sports Coach dan Leader
              </h3>
              <p className="text-muted leading-relaxed transition-colors duration-300">
                Memimpin dan melatih tim e-sports di tingkat sekolah, dengan
                fokus pada game Mobile Legends. Mengorganisasi sesi pelatihan
                mingguan, menyusun strategi untuk kompetisi, dan
                mengembangkan potensi pemain untuk mencapai kemenangan dalam
                turnamen lokal. Berhasil menciptakan kombinasi tim yang kuat
                melalui evaluasi berbasis pertandingan internal.
              </p>
            </div>
          </li>
        </motion.ul>
      </div>
    </section>
  );
};

export default AboutSection;
