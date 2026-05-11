import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import GameplayHook from "../components/GameplayHook";
import ArtifactGallery from "../components/ArtifactGallery";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div id="gameplay">
          <GameplayHook />
        </div>
        <ArtifactGallery />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
