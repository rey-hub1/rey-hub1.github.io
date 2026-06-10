import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "framer-motion"
import ThemeToggle from "../ThemeToggle";
import GlassSurface from "../GlassSurface";

const navigation = [
    { name: "Home", id: "home" },
    { name: "Projects", id: "projects" },
    { name: "About Me", id: "about" },
    { name: "Contact", id: "contact" },
];

const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: .4, ease: "easeOut", } },
    exit: { opacity: 0, y: -20, transition: { duration: .3, ease: "easeIn" } },
};

export default function Navbar() {
    return (
        <Disclosure as="nav" className="fixed top-6 inset-x-0 mx-auto z-40 w-[92vw] max-w-4xl transition-colors duration-300">
            <GlassSurface width="100%" height="100%" borderRadius={24} opacity={0.5} blur={16}>
                <div className="w-full px-6 md:px-8">
                    <div className="relative flex h-16 items-center justify-between">
                    {/* Logo */}
                    <a href="#home" className="cursor-target font-display text-xl font-medium text-ink transition-colors duration-300">
                        Reyno<span className="text-accent">.</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={`#${item.id}`}
                                className="cursor-target text-[10px] md:text-xs font-display uppercase tracking-widest text-ink transition-all duration-300 hover:text-accent hover:-translate-y-0.5"
                            >
                                {item.name}
                            </a>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />
                        <DisclosureButton className="cursor-target group relative inline-flex items-center justify-center rounded-none border-2 border-line p-2 text-ink transition-all duration-300 hover:border-accent hover:text-accent focus:outline-none shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none">
                            <Bars3Icon
                                aria-hidden="true"
                                className="block size-6 group-data-[open]:hidden"
                            />
                            <XMarkIcon
                                aria-hidden="true"
                                className="hidden size-6 group-data-[open]:block"
                            />
                        </DisclosureButton>
                    </div>
                </div>
            </div>

            <DisclosurePanel static>
                {({ open }) => (
                    <AnimatePresence>
                        {open && (
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                variants={menuVariants}
                                className="md:hidden border-t border-line/30 transition-colors duration-300"
                            >
                                <div className="flex flex-col gap-1 py-4">
                                    {navigation.map((item) => (
                                        <DisclosureButton
                                            key={item.name}
                                            as="a"
                                            href={`#${item.id}`}
                                            className="cursor-target rounded-none px-2 py-2 text-xs font-display uppercase tracking-widest text-ink transition-all duration-300 hover:text-accent hover:translate-x-1"
                                        >
                                            {item.name}
                                        </DisclosureButton>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}
            </DisclosurePanel>
            </GlassSurface>
        </Disclosure>
    );
}
