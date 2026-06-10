export const Button = ({ children, variant, className, cv = null, onClick = null, type = "button", disabled = false }) => {
  const baseClasses =
    "px-7 py-2.5 text-sm rounded-full transition-colors duration-200 font-medium flex flex-row items-center gap-2";

  const solidClasses = "bg-ink text-bg hover:bg-accent hover:text-white";
  const outlineClasses =
    "border border-line text-ink bg-transparent hover:border-accent hover:text-accent";
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/file/cv_contoh.pdf"; // Ganti dengan path file CV
    link.download = "cv_contoh.pdf"; // Nama file yang akan diunduh
    link.click(); // Memulai download
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={` ${baseClasses} ${
        variant === "outline" ? outlineClasses : solidClasses
      } ${className} disabled:opacity-60 disabled:cursor-not-allowed`}
      onClick={cv === "true" ? downloadCV : onClick}
    >
      {children}
    </button>
  );
};
