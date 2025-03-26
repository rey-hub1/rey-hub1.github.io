// import { Footer } from './Footer';
// import Footer from '@components/Footer';



import { FiPenTool } from "react-icons/fi";
import { IoCodeSlash } from "react-icons/io5";
import TextAnimateHuruf from "../utils/TextAnimateHuruf";
import TextAnimateKata from "../utils/TextAnimateKata";
import Lengket from "../utils/Lengket";
import { useEffect, useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
// import Lenis from "lenis";
import Lenis from '@studio-freight/lenis'
import { Button } from "../Components/Button/Button";
import { Link } from "react-router-dom";



function Home() {
    useEffect(() => {
        const lenis = new Lenis();

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => {
            lenis.destroy(); // Hancurkan instance Lenis saat unmount
        };
    }, []);
    return (
        <div className="text-Az-100 relative  min-w-[100vw]">
            {/* SECTION 1 */}
            <Section1 />
            {/* SECTION 2 */}
            <Section2 />
            {/* SECTION 3 */}
            <Section3 />
            {/* <Footer /> */}
        </div>
    )
}

const Card = ({ icon, title, description }) => {
    return (
        <div className="bg-Az-950 text-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center w-[150px] sm:w-[190px] md:w-[280px]">
            <div className="flex items-center justify-center rounded-full p-6 bg-[#1E2A2F] mb-4">
                {icon}
            </div>
            <h2 className="text-base font-semibold mb-2">{title}</h2>
            <p className="text-gray-300 text-xs">{description}</p>
        </div>
    );
};


const ProjectCard = () => {
    return (
        <div className="bg-gradient-to-br from-[#78D5D7] to-[#50C4C8] w-full h-64 rounded-lg shadow-lg"></div>
    );
};



const Section1 = () => {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll()
    const rotate = useTransform(scrollYProgress, [0, 1], [0, -60],)
    {/* SEC 1 */ }
    return (
        <div ref={ref} className="flex relative items-center gap-[8vw]   min-w-[100vw] pt-[2vh] pb-1  md:px-0 
        h-[55vh] sm:h-[50vh]  md:h-[42vh] lg:h-[65vh] xl:h-[73vh]  ">
            <motion.img src={"/Portofolio/images/v2/HomeTop12Invert.png"}
                style={{ rotate }}
                className="block md:hidden absolute 
                    z-0
                    -right-[40%]     
                    w-[60%] md:w-[45%] lg:w-[41%] xl:w-[40%]   " />
            {/* bungkus Gambar1  */}
            <div className="w-[37%] z-0 h-full hidden md:static md:opacity-100 opacity-30  md:block">

                {/* Gambar */}
                {/* Bulet */}

                <motion.img src={"/Portofolio/images/v2/HomeTop12.png"}
                    style={{ rotate }}
                    className="hidden md:block absolute 
                    -bottom-2
                    -left-[30%] md:-left-[7%] lg:-left-[6%]    
                    w-[60%] md:w-[45%] lg:w-[41%] xl:w-[40%]   " />
                {/* MUKA */}
                <img src="/Portofolio/images/v2/HomeTop2.png"
                    className="absolute 
                    bottom-0
                    left-[30%] md:-left-[1%] lg:-left-[1%] 
                    w-[0%] md:w-[30%] lg:w-[27%] xl:w-[27%] " />

            </div>
            {/* <img src="/Portofolio/images/v2/HomeTop.png" /> */}
            <div className="flex z-0 flex-grow  px-4 sm:w-[63%] flex-col gap-2  mb-16 md:mb-1  ">
                <h2 className="text-4xl tracking-wider">Hello!</h2>
                <h2 className="text-4xl tracking-wider  ">I’m Reyno Nawfal Ghaisan</h2>
                <p className="w-[86%]" >A Software Engineering student passionate about tech, AI, and business. I love building websites, exploring AI, and creating random YouTube content. Always learning, always innovating.</p>
                <div className="flex gap-4 w-full mt-1">
                    <Button className="">Contact Me</Button>
                    <Button variant="outline" className="" cv="true">Dowload CV</Button>
                </div>
            </div>
        </div>
    );
}

function Section2() {
    // Ref dan Scroll untuk Bagian Pertama
    const ref1 = useRef(null);
    const { scrollYProgress: scrollYProgress1 } = useScroll({
        target: ref1,
        offset: ["0 1", "end start"],
    });


    const bgY1 = useTransform(scrollYProgress1, [0, 1], ["0", "-20%"]);

    // Inview
    const fadeInAnim = {
        initial: {
            opacity: 0,
            y: 10
        },
        animate: {
            opacity: 1,
            y: 0
        }
    }
    const fadeInLeftAnim = {
        initial: {
            opacity: 0,
            x: -50
        },
        animate: {
            opacity: 1,
            x: 0
        }
    }
    return (
        <motion.div
            ref={ref1}
            key="section2"
            style={{ y: bgY1 }}
            className=" z-10 relative flex flex-col lg:flex-row min-h-[0vh] lg:py-[10vh] bg-Az-920 items-center justify-center gap-[10vw] lg:justify-between lg:gap-[3vw] px-[8vw] pt-12 -mb-40"
        >
            {/* Button di atas gambar */}
            <button className="hidden md:block absolute z-10 text-2xl -top-5 -left-2 bg-[#2C4E48] text-white px-7 py-3 rounded-lg shadow-md font-semibold">
                Reyno Nawfal Ghaisan
            </button>
            {
                /* KIRI / atas */
            }
            <div className="flex flex-row lg:flex-col ">
                <div className="flex flex-row lg:flex-col gap-4 md:gap-8 xl:gap-10 ">
                    <motion.div
                        variants={fadeInLeftAnim}
                        initial="initial"
                        whileInView="animate"
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ amount: 0.7, once: true }}
                    >
                        <Card icon={<FiPenTool className="w-7 h-7" />} title="Design" description="I craft intuitive and visually appealing designs that focus on user experience." />
                    </motion.div>
                    <motion.div
                        variants={fadeInLeftAnim}
                        initial="initial"
                        whileInView="animate"
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ amount: 0.7, once: true }}
                    >

                        <Card icon={<IoCodeSlash className="w-7 h-7" />} title="Website Developer" description="I build responsive and user-friendly websites, with clean code with great design." />
                    </motion.div>
                </div>

            </div>

            {
                /* KANAN / Bawah */
            }
            <div className="text-white flex flex-col justify-center h-full mb-[8vh]">
                <motion.p
                    className="text-Az-300 text-sm mb-1"
                    variants={fadeInAnim}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ amount: 0.7, once: true }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                >-My Skills</motion.p>
                {/* <h2 className="text-4xl font-bold mb-1">
                WHY SHOULD <span className="text-Az-200">ME?</span>
            </h2> */}
                <TextAnimateHuruf className="text-4xl font-bold mb-1" >Why Should me? </TextAnimateHuruf>
                <TextAnimateKata className="leading-3 mb-3 " >I&apos;m not just a developer—I&apos;m a creative problem solver who loves
                    exploring AI, web development, and business. I combine technical skills
                    with a strategic mindset, always looking for ways to create impactful
                    and innovative solutions. Beyond coding, I enjoy making engaging content
                    and continuously learning to stay ahead in the ever-evolving tech world.
                    Let&apos;s build something great together!</TextAnimateKata>

                {/* <p className="text-gray-400 text-sm mb-6">
                I&apos;m not just a developer—I&apos;m a creative problem solver who loves
                exploring AI, web development, and business. I combine technical skills
                with a strategic mindset, always looking for ways to create impactful
                and innovative solutions. Beyond coding, I enjoy making engaging content
                and continuously learning to stay ahead in the ever-evolving tech world.
                Let&apos;s build something great together!
            </p> */}
                <Lengket className="mt-[1vw] w-fit">
                    <Button variant="" className="" ><Link to={"/about"}>Learn More About Me</Link></Button>
                </Lengket>
            </div>
        </motion.div>);
}
const Section3 = () => {
    return (
        <div className="px-[8vw] w-screen bg-Az-950 pb-[30vh] pt-[11vh]">
            {/* Title */}
            <div className="mb-6">
                <p className="text-Az-300 text-sm">My Projects</p>
                <h2 className="text-4xl font-bold">My Recent <span className="text-Az-100">Works</span> </h2>
            </div>

            {/* Grid Projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProjectCard />
                <ProjectCard />
            </div>

            {/* See All Button */}
            <Link className="mt-6 text-right text-white font-semibold hover:underline" to="/projects">
                See All →
            </Link>
        </div>
    );
};


export default Home;