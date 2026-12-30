import { useState, useEffect, useRef } from "react";
import { FaTwitch, FaYoutube, FaDiscord } from "react-icons/fa";
import { emitSectionNavigate } from "@/lib/scrollEvents";

const sectionLinks = [
  { id: "about", label: "ABOUT" },
  { id: "socials", label: "SOCIALS" },
  { id: "support", label: "SUPPORT" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
        setScrolled(window.scrollY > 50);
        if (window.scrollY < 200) setActiveSection("");
        frame = 0;
      });
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    updateScrollState();
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const sections = sectionLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    emitSectionNavigate(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`site-nav transition-all duration-300 ${
        scrolled ? "site-nav-scrolled" : ""
      }`}
    >
      <div className="scroll-progress-track" aria-hidden="true">
        <span ref={progressRef} />
      </div>
      <div className="site-container site-nav-inner">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="site-nav-brand group"
          aria-label="Back to top"
        >
          <span className="font-display text-lg tracking-widest text-foreground group-hover:text-primary transition-colors">
            blip<span className="text-primary">r6</span>
          </span>
        </button>

        <div className="hidden sm:flex items-center gap-5">
          {sectionLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              aria-current={activeSection === id ? "location" : undefined}
              className={`site-nav-link ${activeSection === id ? "is-active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {[
            {
              icon: <FaTwitch />,
              url: "https://www.twitch.tv/blipr6",
              label: "Twitch",
            },
            {
              icon: <FaYoutube />,
              url: "https://www.youtube.com/@blipR6",
              label: "YouTube",
            },
            {
              icon: <FaDiscord />,
              url: "https://discord.gg/7kQfMg8MXK",
              label: "Discord",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="site-nav-social"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;