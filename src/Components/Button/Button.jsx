export const Button = ({ children, variant, className, href, cv = null, onClick = null, type = "button", disabled = false }) => {
  const baseClasses =
    "cursor-target px-6 py-3 text-xs sm:text-sm rounded-none border-2 sm:border-[3px] transition-all duration-100 font-display flex flex-row items-center justify-center gap-2 uppercase tracking-widest shadow-[4px_4px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0_0_currentColor] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none";

  const solidClasses = "bg-ink border-ink text-bg hover:bg-accent hover:border-accent hover:text-bg";
  const outlineClasses =
    "border-ink text-ink bg-bg hover:border-accent hover:text-accent";
  const downloadCV = () => {
    if (!cv) return;
    const link = document.createElement("a");
    link.href = cv;
    link.download = "Reyno-Nawfal-CV.pdf";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const classes = `${baseClasses} ${variant === "outline" ? outlineClasses : solidClasses} ${className ?? ""}`;

  if (href) {
    return <a className={`${classes} w-fit no-underline`} href={href}>{children}</a>;
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${classes} disabled:opacity-60 disabled:cursor-not-allowed`}
      onClick={cv ? downloadCV : onClick}
    >
      {children}
    </button>
  );
};
