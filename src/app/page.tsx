import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { themeBlack } from "@/constants";

export default function Home() {
  return (
    <div style={{ color: themeBlack }} className="bg-white text-sm">
      <Navbar />
      <Hero />
    </div>
  );
}
