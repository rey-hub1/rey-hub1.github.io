import { useState } from "react";
import emailjs from "@emailjs/browser";
import { BsInstagram } from "react-icons/bs";
import { FaDev, FaLinkedin, FaStackOverflow } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Contact() {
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
        <div className="min-h-full ">
            <ToastContainer />
            <div className="">
                {/* Background Image */}
                <img src="/images/hijau.jpeg"
                    className="h-[25vh] w-full object-cover opacity-15 rounded-b-7xl"
                    alt="Background"
                    loading="lazy"
                    decoding="async"
                />
                <div className="-mt-40 px-[4vw] lg:px-0">
                    {/* Contact Form Container */}
                    <div className="grid sm:grid-cols-2 opacity-90 items-start text-[#d9eeea] gap-4 sm:gap-14 p-8 mx-auto max-w-4xl bg-[#233e3d] shadow-2xl rounded-md">
                        {/* Contact Information */}
                        <div>
                            <h1 className="text-3xl font-bold">Let&apos;s Connect</h1>
                            <p className="text-sm mt-4 ">
                                Interested in collaborating or exploring new business opportunities?
                                Let&apos;s build something amazing together.
                            </p>

                            {/* Email Section */}
                            <div className="mt-4 sm:mt-12">
                                <h2 className="text-xl font-bold">Email</h2>
                                <ul className="mt-2 sm:mt-4">
                                    <li className="flex items-center">
                                        <div className="bg-[#b2ddd6] p-3 rounded-full flex items-center justify-center shrink-0">
                                            <MdOutlineMail size={25} className="text-Az-900" />
                                        </div>
                                        <a href="mailto:reynonaufal2907@gmail.com" className="text-sm ml-4">
                                            <small className="block">Email</small>
                                            <strong>reynonaufal2907@gmail.com</strong>
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            {/* Social Media Links */}
                            <div className="mt-4 sm:mt-12">
                                <h2 className="text-xl font-bold">Social Media</h2>
                                <ul className="grid grid-cols-2 sm:grid-cols-4 mt-4 gap-[1vw] w-fit">
                                    <a href="https://www.linkedin.com/in/reyno-nawfal-ghaisan-7a9b68341/" target="_blank" rel="noopener noreferrer">
                                        <li className="bg-[#b2ddd6] p-3 rounded-full flex items-center justify-center shrink-0">
                                            <FaLinkedin  className="text-Az-900 text-[25px]" />
                                        </li>
                                    </a>
                                    <a href="https://www.instagram.com/reyyn23/" target="_blank" rel="noopener noreferrer">
                                        <li className="bg-[#b2ddd6] p-3 rounded-full flex items-center justify-center shrink-0">
                                            <BsInstagram className="text-Az-900 text-[25px]" />
                                        </li>
                                    </a>
                                    <a href="https://www.instagram.com/reyyn23/" target="_blank" rel="noopener noreferrer">
                                        <li className="bg-[#b2ddd6] p-3 rounded-full flex items-center justify-center shrink-0">
                                            <FaStackOverflow className="text-Az-900 text-[25px]" />
                                        </li>
                                    </a>
                                    <a href="https://www.instagram.com/reyyn23/" target="_blank" rel="noopener noreferrer">
                                        <li className="bg-[#b2ddd6] p-3 rounded-full flex items-center justify-center shrink-0">
                                            <FaDev   className="text-Az-900 text-[25px]" />
                                        </li>
                                    </a>
                                </ul>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <form onSubmit={sendEmail} className="ml-auto space-y-4 text-[#264948]">
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your Name"
                                className="w-full bg-[#f4f9f8] rounded-md py-2.5 px-4 border text-sm outline-blue-500"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Your Email"
                                className="w-full bg-[#f4f9f8] rounded-md py-2.5 px-4 border text-sm outline-blue-500"
                                required
                            />
                            <input
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="Subject"
                                className="w-full bg-[#f4f9f8] rounded-md py-2.5 px-4 border text-sm outline-blue-500"
                                required
                            />
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Your Message"
                                rows={6}
                                className="w-full bg-[#f4f9f8] rounded-md px-4 border text-sm pt-2.5 outline-blue-500"
                                required
                            ></textarea>
                            <button
                                type="submit"
                                className="bg-[#5aa79f] hover:bg-[#0b1919] hover:text-[#d9eeea] transition-all duration-200 rounded-md text-sm px-4 py-3 w-full mt-6"
                                disabled={loading}
                            >
                                {loading ? "Sending..." : "Send Message"}
                            </button>
                            {success && <p className="text-sm mt-2">{success}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
