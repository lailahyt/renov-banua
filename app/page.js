import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Layanan from "../components/Layanan";
import Portofolio from "../components/Portofolio";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Layanan />
      <Portofolio />
    </main>
  );
}