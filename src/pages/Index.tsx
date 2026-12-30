import Navbar from "@/components/Navbar";
import LandingSection from "@/components/LandingSection";

import ProfileSection from "@/components/ProfileSection";
import SocialLinks from "@/components/SocialLinks";
import SupportLinks from "@/components/SupportLinks";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="site-shell">
      <div className="site-skyline" aria-hidden="true" />
      <Navbar />
      <LandingSection />
      <ProfileSection />
      <SocialLinks />
      <SupportLinks />
      <Footer />
    </main>
  );
};

export default Index;
