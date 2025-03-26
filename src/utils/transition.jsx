import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function PageTransition({ children }) {
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 800); // Hapus animasi setelah selesai
    }, []);

    return (
        <div className="relative">
            {children}

            {/* Layer Hijau Tua untuk Transisi */}
            {isAnimating && (
                <motion.div
                    initial={{ y: "100%" }} // Muncul dari bawah
                    animate={{ y: "0%" }}   // Naik menutupi layar
                    exit={{ y: "-100%" }}   // Keluar ke atas
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed top-0 left-0 w-full h-full bg-green-900 z-50"
                    onAnimationComplete={() => setIsAnimating(false)} // Hilangkan dari DOM setelah animasi selesai
                />
            )}
        </div>
    );
}
