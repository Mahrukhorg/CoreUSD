import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Stats from "./components/Stats";
import PegSection from "./components/PegSection";
import MintSimulator from "./components/MintSimulator";
import Protocol from "./components/Protocol";
import TronNetwork from "./components/TronNetwork";
import Ecosystem from "./components/Ecosystem";
import Roadmap from "./components/Roadmap";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative bg-void text-ice font-body antialiased selection:bg-crimson selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Stats />
        <PegSection />
        <MintSimulator />
        <Protocol />
        <TronNetwork />
        <Ecosystem />
        <Roadmap />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
