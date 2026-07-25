import { useLenis } from "./hooks/useLenis";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import CoreExpertise from "./components/CoreExpertise";
import Services from "./components/Services";
import WorkProcess from "./components/WorkProcess";
import Tools from "./components/Tools";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  useLenis();

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Experience />
        <CoreExpertise />
        <Services />
        <WorkProcess />
        <Tools />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
