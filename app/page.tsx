import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";

export default function Home() {
  return (
    <main className="min-h-screen sentinel-bg">
      <Navbar />
      <Hero />
    </main>
  );
}