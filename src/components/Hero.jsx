// src/components/Hero.jsx
import { Button } from "@/components/ui/button"
export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-5xl text-black md:text-7xl font-bold leading-tight">
        Discover the Future <br /> of Innovation
      </h1>
      <p className="mt-6 text-lg text-black md:text-xl text-gray-600 max-w-2xl">
        We build cutting-edge solutions that transform your business and
        accelerate growth.
      </p>
      <div className="mt-8 flex space-x-4">
        <Button variant="outlineWhite" className="rounded-2xl">About Me</Button>
        <Button className="rounded-2xl">Portofolio</Button>
      </div>
    </section>
  );
}
