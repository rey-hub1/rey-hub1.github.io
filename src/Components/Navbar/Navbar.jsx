import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "framer-motion"
import ThemeToggle from "../ThemeToggle";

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
        <Disclosure as="nav" className="sticky top-0 z-40 w-full border-b border-line bg-bg/80 backdrop-blur transition-colors duration-300">
            <div className="mx-auto px-[6vw] md:px-[8vw]">
                <div className="relative flex h-16 items-center justify-between">
                    {/* Logo */}
                    <a href="#home" className="font-display text-xl font-medium text-ink transition-colors duration-300">
                        Reyno<span className="text-accent">.</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={`#${item.id}`}
                                className="text-sm font-medium text-ink transition-colors duration-300 hover:text-accent"
                            >
                                {item.name}
                            </a>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />
                        <DisclosureButton className="group relative inline-flex items-center justify-center rounded-full p-2 text-ink transition-colors duration-300 hover:text-accent focus:outline-none">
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
                                className="md:hidden border-t border-line bg-bg transition-colors duration-300"
                            >
                                <div className="flex flex-col gap-1 px-[6vw] py-4">
                                    {navigation.map((item) => (
                                        <DisclosureButton
                                            key={item.name}
                                            as="a"
                                            href={`#${item.id}`}
                                            className="rounded-md px-2 py-2 text-base font-medium text-ink transition-colors duration-300 hover:text-accent"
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
        </Disclosure>
    );
}
