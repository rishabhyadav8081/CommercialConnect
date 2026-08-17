import "./App.css";
import HeroSection from "./Hero";
import PropertyExplorer from "./Card";
import AudiencePaths from "./AudiencePaths";

export default function Home({ onEnquire }) {
  return (
    <main>
      <HeroSection onEnquire={onEnquire} />
      <AudiencePaths onEnquire={onEnquire} />
      <PropertyExplorer />
    </main>
  );
}
