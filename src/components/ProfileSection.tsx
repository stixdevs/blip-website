import { useEffect } from "react";
import profileArt from "@/assets/motorcycle-profile.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { onSectionNavigate } from "@/lib/scrollEvents";

const ProfileSection = () => {
  const heading = useScrollReveal();
  const card = useScrollReveal({ rootMargin: "0px 0px -80px 0px" });

  useEffect(() => {
    return onSectionNavigate(() => {
      heading.reset();
      card.reset();
    });
  }, [heading.reset, card.reset]);

  return (
    <section id="about" className="site-section site-container">
      <div
        ref={heading.ref}
        className={`pixel-section-heading reveal-up ${heading.isVisible ? "reveal-visible" : "reveal-hidden"}`}
      >
        <span />
        <h2>ABOUT ME</h2>
        <span />
      </div>

      <div
        ref={card.ref}
        className={`about-card reveal-scale ${card.isVisible ? "reveal-visible" : "reveal-hidden"}`}
      >
        <div className="about-copy">
          <h3>Hey! I’m BlipR6 <span>✦</span></h3>
          <p className="about-lead">
            I’m a streamer and Rainbow Six Siege content creator. I started streaming in 2025, and
            I’m working to make it my full-time dream.
          </p>
          <p className="about-note">
            I love the community we’ve built together—with the people around me and all of you who
            tune in. I thank God for this journey and feel truly blessed by your support. Cheeto and
            Mochi, my two cats, and I appreciate every one of you. I’m especially grateful to my
            husband for making it possible for me to pursue this full-time. Thanks for being here!
          </p>
        </div>
        <div className="about-art">
          <img
            src={profileArt}
            alt="BlipR6 sitting on a motorcycle wearing a helmet"
          />
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
