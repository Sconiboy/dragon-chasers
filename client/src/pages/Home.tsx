import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-red-500 to-amber-400 tracking-wider">
            DRAGON CHASERS
          </h1>
          <p className="text-xl text-amber-200/80 font-light tracking-widest">
            Packaging Design System
          </p>
        </div>

        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>

        <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Explore multiple design variations inspired by traditional Asian opium den aesthetics. 
          Each design features ornate dragons, rich color palettes, and vintage apothecary styling.
        </p>

        <div className="flex gap-4 justify-center pt-8">
          <Link href="/designs">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold px-8 py-6 text-lg shadow-lg shadow-red-900/50"
            >
              View Design Variations
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 text-sm text-amber-200/60">
          <div className="space-y-1">
            <div className="text-2xl font-bold text-amber-400">4</div>
            <div>Design Variations</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-amber-400">3</div>
            <div>Package Formats</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-amber-400">100%</div>
            <div>Print Ready</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-amber-400">CMYK</div>
            <div>Color Mode</div>
          </div>
        </div>
      </div>
    </div>
  );
}
