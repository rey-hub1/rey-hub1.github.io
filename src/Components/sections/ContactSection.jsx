import { useState } from "react";
import emailjs from "@emailjs/browser";
import { BsInstagram } from "react-icons/bs";
import { FaDev, FaLinkedin, FaStackOverflow } from "react-icons/fa";
import { MdOutlineMail, MdArrowOutward } from "react-icons/md";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Button } from "../Button/Button";

const socialLinks = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/reyno-nawfal-ghaisan-7a9b68341/",
        icon: FaLinkedin,
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/reyyn23/",
        icon: BsInstagram,
    },
    {
        label: "Stack Overflow",
        href: "https://www.instagram.com/reyyn23/",
        icon: FaStackOverflow,
    },
    {
        label: "Dev.to",
        href: "https://www.instagram.com/reyyn23/",
        icon: FaDev,
    },
];

const inputClasses =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors";

export default function ContactSection() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);

    const notifySuccess = () => toast.success("Successfully Sent", { position: "bottom-center", theme: "dark", transition: Slide });
    const notifyError = () => toast.error("Error While Sending", { position: "bottom-center", theme: "dark", transition: Slide });


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const sendEmail = async (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .send(
                "service_gis18kf", // Ganti dengan Service ID dari EmailJS
                "template_yxj446i", // Ganti dengan Template ID dari EmailJS
                {
                    from_name: form.name,
                    from_email: form.email,
                    subject: form.subject,
                    message: form.message,
                },
                "EWtshrg2jjMWtIw_t" // Ganti dengan Public Key dari EmailJS
            )
            .then(() => {
                notifySuccess();
                setForm({ name: "", email: "", subject: "", message: "" });
            })
            .catch(() => {
                setSuccess("Gagal mengirim pesan. Coba lagi nanti.");
                notifyError();
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <section
            id="contact"
            className="bg-bg text-ink py-24 md:py-32 lg:py-40 transition-colors duration-300"
        >
            <ToastContainer />
            <div className="max-w-6xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left: Heading + Info */}
                    <div className="flex flex-col">
                        <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
                            Get in Touch
                        </p>
                        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.1] mb-6">
                            Let&apos;s build
                            <br />
                            something <span className="text-accent">together.</span>
                        </h2>
                        <p className="text-muted text-base md:text-lg max-w-md mb-10">
                            Interested in collaborating or exploring new opportunities?
                            I&apos;m always open to a conversation.
                        </p>

                        {/* Email */}
                        <a
                            href="mailto:reynonaufal2907@gmail.com"
                            className="cursor-target group inline-flex items-center gap-3 mb-12 w-fit"
                        >
                            <span className="flex items-center justify-center w-11 h-11 rounded-none border-2 border-line group-hover:border-accent group-hover:text-accent transition-colors duration-300 shrink-0">
                                <MdOutlineMail size={20} />
                            </span>
                            <span className="text-base md:text-lg group-hover:text-accent transition-colors duration-300">
                                reynonaufal2907@gmail.com
                            </span>
                        </a>

                        {/* Social Links */}
                        <div className="mt-auto pt-8 border-t border-line">
                            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-5">
                                Find me on
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {socialLinks.map(({ label, href, icon: Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="cursor-target flex items-center justify-center w-11 h-11 rounded-none border-2 border-line text-ink transition-all duration-100 hover:border-accent hover:text-accent shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none"
                                    >
                                        <Icon className="text-lg" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <form onSubmit={sendEmail} className="flex flex-col gap-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className={inputClasses}
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                className={inputClasses}
                                required
                            />
                        </div>
                        <input
                            type="text"
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            placeholder="Subject"
                            className={inputClasses}
                            required
                        />
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Your Message"
                            rows={6}
                            className={`${inputClasses} resize-none`}
                            required
                        ></textarea>
                        <Button type="submit" disabled={loading} className="w-full justify-center mt-2">
                            {loading ? "Sending..." : "Send Message"}
                            {!loading && <MdArrowOutward className="text-lg" />}
                        </Button>
                        {success && <p className="text-sm text-muted">{success}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
}
