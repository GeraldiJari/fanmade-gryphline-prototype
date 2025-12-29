import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovingLines from "./components/MovingLines";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // mapping background tiap section/point
  const backgrounds = {
    hero: "/Her_Memory_Be_A_Blessing.png",
    point1: "/Her_Memory_Be_A_Blessing.png",
    point2: "/iberia.jpeg",
    point3: "/One_Last_Moment.png",
  };

return (
  <main
    className="relative min-h-screen transition-all duration-700"
    style={{
      backgroundImage: `url(${backgrounds[activeSection] || backgrounds.hero})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* Garis bergerak (hilang saat point3) */}
    {activeSection !== "point3" && (
      <MovingLines activePoint={activeSection} />
    )}

    <Navbar onNavigate={setActiveSection} />

    <section id="hero" className="h-screen flex items-center justify-center">
      <Hero />
    </section>

    {/* Titik-titik Transparan */}
    <div
      id="point1"
      onClick={() => setActiveSection("point1")}
      className="absolute top-[150px] left-[300px] w-3 h-3 rounded-full bg-transparent cursor-pointer"
    ></div>
    <div
      id="point2"
      onClick={() => setActiveSection("point2")}
      className="absolute top-[250px] right-[300px] w-3 h-3 rounded-full bg-transparent cursor-pointer"
    ></div>
    <div
      id="point3"
      onClick={() => setActiveSection("point3")}
      className="absolute top-[500px] left-[300px] w-3 h-3 rounded-full bg-transparent cursor-pointer"
    ></div>
  </main>
);

}
