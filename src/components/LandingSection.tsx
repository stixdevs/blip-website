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
  getParents().forEach((p) => params.append("parent", p));
  return `https://player.twitch.tv/?${params.toString()}`;
};

const LandingSection = () => {
  return (
    <section className="landing-section">
      <div className="site-container landing-content">
        <div className="landing-brand">
          <p className="landing-kicker">RAINBOW SIX SIEGE · STREAMER · BEE ENJOYER</p>
          <h1 className="pixel-wordmark">
            BLIP<span>R6</span>
          </h1>
          <p className="landing-tagline">Good games, questionable plays, great company.</p>
        </div>

        <div className="pixel-art-banner" aria-hidden="true">
          <img src={pixelHiveArt} alt="" />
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
      </div>
    </section>
  );
};

export default LandingSection;