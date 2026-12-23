import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Feature";
import Resources from "../components/Resources";
import About from "../components/About";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Resources />
      <About />
      <Footer />
    </>
  );
}

export default Home;
