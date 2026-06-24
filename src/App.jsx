import About from "./components/About";
import DownloadApp from "./components/DownloadApp";
import EasyToUse from "./components/EasyToUse";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Services from "./components/Services";
import Stats from "./components/Stats";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Stats />
        <EasyToUse />
        <Services />
        <HowItWorks />
        <DownloadApp />
      </main>
      <Footer />
    </>
  );
};

export default App;
