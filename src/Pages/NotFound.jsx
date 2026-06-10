
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../Components/Button/Button";

function NotFound() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-bg text-ink overflow-hidden font-sans transition-colors duration-300 px-6">
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.h1
          className="font-display text-[7rem] sm:text-[10rem] md:text-[14rem] font-bold leading-none tracking-tight text-ink select-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          404
        </motion.h1>

        <motion.div
          className="mt-2 md:mt-4 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="font-display text-2xl md:text-4xl font-medium mb-4 tracking-tight">
            Halaman ini <span className="italic text-accent">tidak ditemukan</span>
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed mb-10">
            Halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau
            tidak pernah ada. Mari kembali ke halaman utama.
          </p>

          <Link to="/" className="inline-flex">
            <Button variant="solid" className="px-10 py-3">
              Kembali ke Beranda
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default NotFound;
