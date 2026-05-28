import LogoSection from "./sections/LogoSection";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import FeatureCards from "./sections/FeatureCards";
import ExperienceSection from "./sections/ExperienceSection";
import TeachStack from "./sections/TeachStack";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ShowcaseSection />
      {/* <LogoSection/> */}
      <FeatureCards/>
      <ExperienceSection />
      <TeachStack/>
      <Contact />
      <Footer/>
    </>
  );
}

export default App;
