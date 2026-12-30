import { useEffect } from "react";
import { FaDonate, FaGift, FaEtsy } from "react-icons/fa";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { onSectionNavigate } from "@/lib/scrollEvents";

interface SupportLink {
  name: string;
  url: string;
  description: string;
  icon: React.ReactNode;
}

const links: SupportLink[] = [
  {
    name: "TIPS",
    url: "https://streamelements.com/blipr6/tip",
    description: "Tip directly on streamelements",
    icon: <FaDonate />,
  },
  {
    name: "THRONE",
    url: "https://throne.com/blipr6",
    description: "Gift a wishlist item",
    icon: <FaGift />,
  },
  {
    name: "ETSY",
    url: "https://www.etsy.com/shop/BlipR6",
    description: "Shop BlipR6 on Etsy",
    icon: <FaEtsy />,
  },
];

const SupportLinks = () => {
  const heading = useScrollReveal();
  const grid = useScrollReveal({ rootMargin: "0px 0px -40px 0px" });

  useEffect(() => {
    return onSectionNavigate(() => {
      heading.reset();
      grid.reset();
    });
  }, [heading.reset, grid.reset]);

  return (
    <section id="support" className="site-section site-container">
        <div
          ref={heading.ref}
          className={`reveal-up ${heading.isVisible ? "reveal-visible" : "reveal-hidden"}`}
        >
          <div className="pixel-section-heading">
            <span />
            <h2>SUPPORT ME</h2>
            <span />
          </div>
        </div>

        <div
          ref={grid.ref}
          className={`support-row reveal-stagger ${grid.isVisible ? "reveal-visible" : "reveal-hidden"}`}
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.name}: ${link.description}`}
              className="support-link"
            >
              <span className="support-link-icon">{link.icon}</span>
              <span>{link.name}</span>
            </a>
          ))}
        </div>
    </section>
  );
};

export default SupportLinks;
