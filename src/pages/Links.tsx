import { FaTwitch, FaYoutube, FaDiscord, FaDonate, FaGift, FaEtsy } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import pixelHiveArt from "@/assets/pixel-hive.png";

const TWITCH_CHANNEL = "blipr6";

const getParents = () => {
  const parents = new Set<string>();
  parents.add("localhost");
  parents.add(window.location.hostname);
  return Array.from(parents);
};

const buildEmbedUrl = () => {
  const params = new URLSearchParams();
  params.set("channel", TWITCH_CHANNEL);
  params.set("autoplay", "true");
  getParents().forEach((parent) => params.append("parent", parent));
  return `https://player.twitch.tv/?${params.toString()}`;
};

interface LinkItem {
  name: string;
  url: string;
  icon: React.ReactNode;
  external: boolean;
  active: boolean;
}

const linkItems: LinkItem[] = [
  {
    name: "Tips — StreamElements",
    url: "https://streamelements.com/blipr6/tip",
    icon: <FaDonate />,
    external: true,
    active: true,
  },
  {
    name: "Throne — Send a Gift!",
    url: "https://throne.com/blipr6",
    icon: <FaGift />,
    external: true,
    active: true,
  },
  {
    name: "Etsy — Shop BlipR6",
    url: "https://www.etsy.com/shop/BlipR6",
    icon: <FaEtsy />,
    external: true,
    active: true,
  },
];

const socials = [
  { name: "Twitch", icon: <FaTwitch />, url: "https://www.twitch.tv/blipr6" },
  { name: "YouTube", icon: <FaYoutube />, url: "https://www.youtube.com/@blipR6" },
  { name: "Discord", icon: <FaDiscord />, url: "https://discord.gg/7kQfMg8MXK" },
];

const Links = () => {
  return (
    <main className="site-shell links-shell">
      <div className="site-skyline" aria-hidden="true" />
      <div className="site-container link-page">
        <header className="links-header">
          <Link to="/" className="pixel-wordmark links-wordmark" aria-label="BlipR6 home">
            BLIP<span>R6</span>
          </Link>
          <p className="links-tagline">RAINBOW SIX SIEGE · STREAMER · BEE ENJOYER</p>
          <div className="pixel-art-banner links-art" aria-hidden="true">
            <img src={pixelHiveArt} alt="" />
          </div>
        </header>

        <section className="links-socials" aria-label="Social media">
          <div className="pixel-section-heading reveal-visible">
            <span />
            <h2>FOLLOW ME</h2>
            <span />
          </div>
          <div className="social-row">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="social-link"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </section>

        <nav className="links-list" aria-label="BlipR6 links">
          {linkItems.map((item) => {
            const content = (
              <>
                <span className="links-list-icon">{item.icon}</span>
                <span className="links-list-name">{item.name}</span>
                {item.external && <ArrowUpRight className="links-list-arrow" aria-hidden="true" />}
              </>
            );

            if (!item.active) {
              return (
                <div key={item.name} className="links-list-item is-inactive">
                  {content}
                </div>
              );
            }

            if (item.external) {
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="links-list-item"
                >
                  {content}
                </a>
              );
            }

            return (
              <Link key={item.name} to={item.url} className="links-list-item">
                {content}
              </Link>
            );
          })}
        </nav>

        <section className="links-stream" aria-label="Twitch stream">
          <div className="pixel-section-heading reveal-visible">
            <span />
            <h2>WATCH ON TWITCH</h2>
            <span />
          </div>
          <div className="stream-card">
            <span className="stream-badge">
              <span className="stream-dot" />
              TWITCH PLAYER
            </span>
            <div className="stream-ratio">
              <iframe
                src={buildEmbedUrl()}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                title="blip's Twitch stream"
              />
            </div>
          </div>
        </section>

        <footer className="links-footer">
          <span>© {new Date().getFullYear()} BLIPR6</span>
          <Link to="/">BACK TO BLIPR6.COM</Link>
        </footer>
      </div>
    </main>
  );
};

export default Links;
