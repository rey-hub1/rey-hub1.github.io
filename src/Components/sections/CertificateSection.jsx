import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { readPortfolio } from "../../lib/portfolioContent";
import { ClipLoader } from "react-spinners";

export default function CertificateSection() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      setLoading(true);
      const { data, error } = await readPortfolio("certificates");

      if (error) {
        setError(error.message);
      } else {
        setCertificates(data);
      }
      setLoading(false);
    };

    fetchCertificates();
  }, []);

  return (
    <section id="certificate" tabIndex={-1} className="relative w-full py-24 px-6 md:px-12 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-display text-ink mb-4">
          My <span className="text-accent">Certificates</span>
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Achievements, courses, and certifications I have completed to continuously improve my skills.
        </p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center py-20">
          <ClipLoader color="hsl(var(--accent))" size={40} />
        </div>
      ) : error ? (
        <div className="text-center text-muted py-10">Sertifikat gagal dimuat: {error}</div>
      ) : certificates.length === 0 ? (
        <div className="text-center text-muted py-10">Belum ada sertifikat yang ditambahkan.</div>
      ) : (
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="cursor-target group relative flex flex-col bg-bg border border-line rounded-none hover:border-accent focus-visible:border-accent focus-visible:outline-none text-line hover:text-accent focus-visible:text-accent transition-colors duration-300 cursor-pointer drop-shadow-[4px_4px_0_currentColor] hover:drop-shadow-[6px_6px_0_currentColor] focus-visible:drop-shadow-[6px_6px_0_currentColor] [clip-path:polygon(24px_0,100%_0,100%_calc(100%-14px),calc(100%-14px)_100%,0_100%,0_24px)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 z-20 h-[2px] w-full bg-accent origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-out"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 z-20 w-6 h-6 bg-ink group-hover:bg-accent group-focus-visible:bg-accent transition-colors duration-300 [clip-path:polygon(0_0,100%_0,0_100%)]"
                >
                  <span className="absolute top-0.5 left-0.5 font-display text-[8px] leading-none text-bg select-none">
                    {indexLabel}
                  </span>
                </span>

                <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-surface border-b border-line">
                  {cert.image_url ? (
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-surface" />
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg text-ink transition-colors duration-300 group-hover:text-accent line-clamp-2">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-auto pt-3 flex justify-between items-end border-t border-line">
                    <span className="text-xs uppercase tracking-wider text-accent line-clamp-1">{cert.organization}</span>
                    <span className="text-[10px] text-ink font-display tracking-widest bg-surface px-2 py-1 border border-line whitespace-nowrap ml-2">
                      {cert.issue_date}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
