import { Button } from "../Button/Button";

const navigation = [
  { name: "Home", id: "home" },
  { name: "Projects", id: "projects" },
  { name: "About Me", id: "about" },
  { name: "Contact", id: "contact" },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line bg-bg text-ink transition-colors duration-300">
      {/* CTA Section */}
      <div className="mx-auto max-w-3xl px-[6vw] py-20 md:py-28 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-medium leading-tight">
          Let's build something <span className="italic text-accent">awesome</span> together.
        </h2>
        <p className="mt-4 text-muted">
          Reach out if you have a project in mind.
        </p>
        <Button className="mt-8 mx-auto" onClick={() => scrollTo("contact")}>
          Contact Me
        </Button>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-line">
        <div className="mx-auto px-[6vw] md:px-[8vw] py-8 flex flex-col items-center gap-6">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-muted transition-colors duration-300 hover:text-accent"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex flex-col md:flex-row items-center justify-between gap-2 w-full text-xs text-muted">
            <p>
              Development by{" "}
              <span className="text-accent">Reyno Nawfal Ghaisan</span>
            </p>
            <p>&copy; {new Date().getFullYear()} Reyno Nawfal Ghaisan</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
