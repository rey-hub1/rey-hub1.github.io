import { useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "../ThemeToggle";
import GlassSurface from "../GlassSurface";
import GooeyNav from "../GooeyNav";
import StaggeredMenu from "../StaggeredMenu/StaggeredMenu";

const navigation = [
    { name: "Home", id: "home" },
    { name: "Projects", id: "projects" },
    { name: "Certificate", id: "certificate" },
    { name: "Contact", id: "contact" },
];

const gooeyItems = navigation.map((item) => ({ label: item.name, href: `#${item.id}` }));

const menuItems = navigation.map((item) => ({
    label: item.name,
    link: `#${item.id}`,
    ariaLabel: item.name,
}));

const socialItems = [
    { label: "Instagram", link: "https://www.instagram.com/reyyn23/" },
    { label: "GitHub", link: "https://github.com/reyyn23" },
    { label: "LinkedIn", link: "https://www.linkedin.com/in/reyno-nawfal-ghaisan-7a9b68341/" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleBtnRef = useRef(null);

    return (
        <>
            <nav className="fixed top-4 inset-x-0 mx-auto z-40 w-[92vw] max-w-4xl transition-colors duration-300">
                <GlassSurface width="100%" height="100%" borderRadius={24} opacity={0.5} blur={16}>
                    <div className="w-full px-6 md:px-8">
                        <div className="relative flex h-12 items-center justify-between">
                            {/* Logo */}
                            <a href="#home" className="cursor-target font-display text-xl font-medium text-ink transition-colors duration-300">
                                Reyno<span className="text-accent">.</span>
                            </a>

                            {/* Desktop Navigation */}
                            <div className="hidden md:flex items-center gap-4">
                                <GooeyNav items={gooeyItems} />
                                <ThemeToggle />
                            </div>

                            {/* Mobile Controls */}
                            <div className="flex items-center md:hidden">
                                <button
                                    ref={toggleBtnRef}
                                    type="button"
                                    className="cursor-target flex items-center justify-center w-9 h-9 text-ink transition-colors duration-300 hover:text-accent"
                                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                                    aria-expanded={menuOpen}
                                    onClick={() => setMenuOpen((prev) => !prev)}
                                >
                                    {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </GlassSurface>
            </nav>

            {/* Mobile Staggered Menu */}
            <div className="md:hidden">
                <StaggeredMenu
                    position="right"
                    items={menuItems}
                    socialItems={socialItems}
                    displaySocials={true}
                    socialsTitleHref="/admin/login"
                    displayItemNumbering={true}
                    accentColor="hsl(var(--accent))"
                    colors={["hsl(var(--accent-soft))", "hsl(var(--surface))"]}
                    isFixed={true}
                    closeOnClickAway={true}
                    footer={<ThemeToggle />}
                    showToggle={false}
                    open={menuOpen}
                    onToggle={() => setMenuOpen((prev) => !prev)}
                    onClose={() => setMenuOpen(false)}
                    externalToggleRef={toggleBtnRef}
                />
            </div>
        </>
    );
}
