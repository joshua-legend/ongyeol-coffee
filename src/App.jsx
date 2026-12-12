import { MotionConfig } from "framer-motion";
import FranchiseSection from "./components/sections/FranchiseSection.jsx";
import HeroSection from "./components/sections/HeroSection.jsx";
import MenuSection from "./components/sections/MenuSection.jsx";
import StorySection from "./components/sections/StorySection.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import "./App.css";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main>
        <HeroSection />
        <StorySection />
        <MenuSection />
        <FranchiseSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}

export default App;
