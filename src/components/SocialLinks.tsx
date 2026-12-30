import { useEffect } from "react";
import { FaTwitch, FaYoutube, FaDiscord } from "react-icons/fa";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { onSectionNavigate } from "@/lib/scrollEvents";

interface SocialLink {
  name: string;
  url: string;
  description: string;
  icon: React.ReactNode;
}

const links: SocialLink[] = [
  {
    name: "TWITCH",
    url: "https://www.twitch.tv/blipr6",
    description: "Live streams & VODs",
    icon: <FaTwitch />,
  },
  {
    name: "YOUTUBE",
    url: "https://www.youtube.com/@blipR6",
    description: "Live streams, highlights & content",
    icon: <FaYoutube />,
  },
  {
    name: "DISCORD",
    url: "https://discord.gg/7kQfMg8MXK",
    description: "Join the community",
    icon: <FaDiscord />,
  }
];

const SocialLinks = () => {
  const heading = useScrollReveal();
  const grid = useScrollReveal({ rootMargin: "0px 0px -40px 0px" });

  useEffect(() => {
    return onSectionNavigate(() => {
      heading.reset();
      grid.reset();
    });
  }, [heading.reset, grid.reset]);

  return (
    <section id="socials" className="site-section site-container">
        <div
          ref={heading.ref}
          className={`reveal-up ${heading.isVisible ? "reveal-visible" : "reveal-hidden"}`}
        >
          <div className="pixel-section-heading">
            <span />
            <h2>FOLLOW ME</h2>
            <span />
          </div>
        </div>

        <div
          ref={grid.ref}
          className={`social-row reveal-stagger ${grid.isVisible ? "reveal-visible" : "reveal-hidden"}`}
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.name}: ${link.description}`}
              title={link.description}
              className="social-link"
            >
              {link.icon}
              <span className="sr-only">{link.name}</span>
            </a>
          ))}
        </div>
    </section>
  );
};

export default SocialLinks;
