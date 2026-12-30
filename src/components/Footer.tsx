import { useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { onSectionNavigate } from "@/lib/scrollEvents";

const Footer = () => {
  const footer = useScrollReveal({ threshold: 0.3 });

  useEffect(() => {
    return onSectionNavigate(() => {
      footer.reset();
    });
  }, [footer.reset]);

  return (
    <footer className="site-footer">
      <div
        ref={footer.ref}
        className={`site-container text-center reveal-scale ${footer.isVisible ? "reveal-visible" : "reveal-hidden"}`}
      >
        <p className="font-display text-xs tracking-widest text-muted-foreground">
          © {new Date().getFullYear()} BLIPR6 · THANKS FOR STOPPING BY
        </p>
      </div>
    </footer>
  );
};

export default Footer;
