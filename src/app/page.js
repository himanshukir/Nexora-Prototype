"use client"; // ← MUST be the first line

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { HeroHighlight } from "@/components/ui/hero-highlight";

export default function HomePage() {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  const handleTryNow = () => {
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <HeroHighlight>
        <div className="text-center max-w-3xl mx-auto py-24">
          <h1 className="text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            Introducing <span className="text-primary">Nexora</span>
          </h1>
          <p className="text-2xl text-muted-foreground mb-10 leading-relaxed">
            An advanced <span className="font-semibold text-foreground">AI-powered Quotation System</span> that generates, manages, and
            delivers accurate quotations quickly — reducing manual effort and
            enabling smarter business decisions.
          </p>

          {/* Only the button is interactive */}
          <Button
            onClick={handleTryNow}
            size="lg"
            className="text-lg px-10 py-6 rounded-xl shadow-md bg-black text-white hover:bg-green-600 hover:scale-105 transition-all duration-300"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {hovered ? "Let's gooo" : "Try Now ↗️"}
          </Button>
        </div>
      </HeroHighlight>
    </main>
  );
}
