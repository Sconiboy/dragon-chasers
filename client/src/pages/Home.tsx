import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Flame, Shield, Package } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
        {/* Background smoke effect */}
        <div className="absolute inset-0 opacity-20">
          <img src="/assets/smoke_wisps_texture.png" alt="" className="w-full h-full object-cover" />
        </div>
        
        <div className="max-w-4xl text-center space-y-8 relative z-10">
          <div className="space-y-4">
            <div className="inline-block px-6 py-2 bg-amber-500/20 border border-amber-500/50 rounded-full mb-4">
              <span className="text-amber-300 text-sm font-semibold tracking-wider">LEGAL IN ALL 50 STATES</span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-red-500 to-amber-400 tracking-wider">
              DRAGON CHASERS
            </h1>
            <p className="text-2xl md:text-3xl text-amber-200/90 font-light tracking-wide">
              The Legal Alternative
            </p>
          </div>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>

          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
            Experience the ancient warmth and tranquil embrace that has captivated seekers for centuries. 
            Dragon Chasers delivers a proprietary blend of alkaloids that evokes the legendary comfort of the Orient's 
            most storied sanctuaries—now completely legal and accessible.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/products">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold px-10 py-7 text-lg shadow-lg shadow-red-900/50"
              >
                Explore Products
              </Button>
            </Link>
            <Link href="/wholesale">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-amber-500 text-amber-400 hover:bg-amber-950/50 font-semibold px-10 py-7 text-lg"
              >
                Wholesale Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* The Experience Section */}
      <section className="py-24 px-8 bg-black/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500 mb-16">
            The Experience
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Imagine sinking into plush velvet cushions as wisps of incense curl through lantern-lit shadows. 
                A profound warmth spreads from your center, melting tension like morning mist. Time becomes fluid, 
                worries dissolve, and a deep sense of contentment envelops you.
              </p>
              <p>
                Dragon Chasers captures this legendary sensation—the gentle euphoria, the body's surrender to 
                weightless relaxation, the mind's drift into serene contemplation. This is the warmth that inspired 
                poets, the tranquility that drew emperors to silk-draped chambers.
              </p>
              <p className="text-amber-400 font-semibold">
                No Kratom. No prescriptions. No legal concerns. Just pure, proprietary alkaloid bliss.
              </p>
            </div>
            
            <div className="relative">
              <img 
                src="/assets/dragon_luxe_red_gold.png" 
                alt="Dragon Chasers" 
                className="w-full drop-shadow-2xl animate-pulse"
                style={{ animationDuration: '4s' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Dragon Chasers Section */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500 mb-16">
            Why Choose Dragon Chasers
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-red-950/50 to-black border border-amber-900/30 rounded-lg p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-amber-400">100% Legal</h3>
              <p className="text-gray-300 leading-relaxed">
                Completely legal in all 50 states. No prescriptions, no gray areas, no worries. 
                Our proprietary alkaloid blend is fully compliant and contains zero Kratom.
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-950/50 to-black border border-amber-900/30 rounded-lg p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                <Flame className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-amber-400">Ancient Wisdom</h3>
              <p className="text-gray-300 leading-relaxed">
                Inspired by centuries-old traditions of the Orient's most legendary sanctuaries. 
                Experience the warmth, relaxation, and tranquility that captivated emperors and poets.
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-950/50 to-black border border-amber-900/30 rounded-lg p-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-amber-400">Premium Quality</h3>
              <p className="text-gray-300 leading-relaxed">
                Meticulously crafted proprietary alkaloid formulation. Available in convenient formats: 
                premium bottles, single-serve packs, and travel-ready pouches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section className="py-24 px-8 bg-black/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500 mb-8">
            Four Legendary Varieties
          </h2>
          <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
            Each variation captures a unique aspect of the opium den experience, 
            from luxurious indulgence to mystical transcendence.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-red-950 to-black border border-amber-900/30 rounded-lg p-6 hover:border-amber-500 transition-all">
                <img src="/product_shots/product_lineup_luxe.png" alt="Luxe Opium Den" className="w-full h-48 object-contain mb-4" />
                <h3 className="text-xl font-bold text-amber-400 mb-2">Luxe Opium Den</h3>
                <p className="text-sm text-gray-400">Rich, indulgent warmth</p>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-gray-900 to-black border border-amber-900/30 rounded-lg p-6 hover:border-yellow-500 transition-all">
                <img src="/product_shots/product_lineup_mystic.png" alt="Mystic Dragon" className="w-full h-48 object-contain mb-4" />
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Mystic Dragon</h3>
                <p className="text-sm text-gray-400">Mysterious, powerful embrace</p>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-amber-950 to-black border border-amber-900/30 rounded-lg p-6 hover:border-red-500 transition-all">
                <img src="/product_shots/product_lineup_imperial.png" alt="Imperial Apothecary" className="w-full h-48 object-contain mb-4" />
                <h3 className="text-xl font-bold text-red-400 mb-2">Imperial Apothecary</h3>
                <p className="text-sm text-gray-400">Traditional, authentic tranquility</p>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-purple-950 to-black border border-purple-900/30 rounded-lg p-6 hover:border-purple-500 transition-all">
                <img src="/product_shots/product_lineup_dark.png" alt="Dark Elegance" className="w-full h-48 object-contain mb-4" />
                <h3 className="text-xl font-bold text-purple-400 mb-2">Dark Elegance</h3>
                <p className="text-sm text-gray-400">Sophisticated, modern serenity</p>
              </div>
            </div>
          </div>

          <Link href="/products">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold px-10 py-7 text-lg"
            >
              View All Products
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500">
            Begin Your Journey
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            Step into the warmth. Embrace the tranquility. Chase the dragon—legally, safely, and exquisitely.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/products">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold px-10 py-7 text-lg shadow-lg shadow-red-900/50"
              >
                Shop Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-amber-500 text-amber-400 hover:bg-amber-950/50 font-semibold px-10 py-7 text-lg"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-900/30 bg-black/80 py-8 px-8">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm space-y-2">
          <p className="text-amber-400 font-semibold">LEGAL IN ALL 50 STATES • NO KRATOM • PROPRIETARY ALKALOID BLEND</p>
          <p>© 2025 Dragon Chasers LLC. All rights reserved.</p>
          <p className="text-xs">
            These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>
      </footer>
    </div>
  );
}
