import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, ShoppingCart, Package, Layers } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

type ProductVariation = "luxe" | "mystic" | "imperial" | "dark";
type PackageFormat = "bottle-5" | "mylar-1" | "mylar-2";

interface ProductInfo {
  id: ProductVariation;
  name: string;
  tagline: string;
  experience: string;
  effects: string[];
  bottleImage: string;
  mylar1Image: string;
  mylar2Image: string;
  accentColor: string;
}

const products: ProductInfo[] = [
  {
    id: "luxe",
    name: "Luxe Opium Den",
    tagline: "Rich, Indulgent Warmth",
    experience: "Sink into velvet luxury as waves of golden warmth wash over you. The Luxe Opium Den variety delivers the quintessential opium den experience—deep bodily relaxation paired with euphoric contentment. Feel tension melt away as you're enveloped in a cocoon of tranquil bliss, reminiscent of silk-draped chambers and lantern-lit serenity.",
    effects: ["Deep physical relaxation", "Euphoric warmth", "Stress dissolution", "Tranquil contentment", "Sensory enhancement"],
    bottleImage: "/bottles/bottle_luxe_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_luxe_1count.png",
    mylar2Image: "/mylar_packs/mylar_luxe_2count.png",
    accentColor: "text-amber-400"
  },
  {
    id: "mystic",
    name: "Mystic Dragon",
    tagline: "Mysterious, Powerful Embrace",
    experience: "Enter the realm of shadows and smoke where the dragon dwells. Mystic Dragon offers a more intense, contemplative journey—profound relaxation meets heightened awareness. Time becomes elastic, thoughts flow like incense smoke, and a powerful sense of inner peace anchors your consciousness. This is the path of seekers and philosophers.",
    effects: ["Intense relaxation", "Contemplative mindset", "Time distortion", "Profound peace", "Heightened introspection"],
    bottleImage: "/bottles/bottle_mystic_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_mystic_1count.png",
    mylar2Image: "/mylar_packs/mylar_mystic_2count.png",
    accentColor: "text-yellow-400"
  },
  {
    id: "imperial",
    name: "Imperial Apothecary",
    tagline: "Traditional, Authentic Tranquility",
    experience: "Experience the ancient wisdom of traditional Eastern medicine. Imperial Apothecary delivers a balanced, gentle warmth that honors centuries-old formulations. This is the emperor's choice—refined tranquility without overwhelming intensity. Perfect for those seeking authentic relaxation with a touch of nostalgic reverence.",
    effects: ["Balanced relaxation", "Gentle euphoria", "Mental clarity", "Nostalgic comfort", "Sustained tranquility"],
    bottleImage: "/bottles/bottle_imperial_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_imperial_1count.png",
    mylar2Image: "/mylar_packs/mylar_imperial_2count.png",
    accentColor: "text-red-400"
  },
  {
    id: "dark",
    name: "Dark Elegance",
    tagline: "Sophisticated, Modern Serenity",
    experience: "The contemporary interpretation of timeless bliss. Dark Elegance combines traditional alkaloid wisdom with modern refinement. Experience smooth, sophisticated relaxation—less rustic, more refined. This variety appeals to those who appreciate luxury without excess, serenity without sedation. The thinking person's escape.",
    effects: ["Smooth relaxation", "Mental serenity", "Sophisticated calm", "Balanced mood elevation", "Refined tranquility"],
    bottleImage: "/bottles/bottle_dark_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_dark_1count.png",
    mylar2Image: "/mylar_packs/mylar_dark_2count.png",
    accentColor: "text-purple-400"
  }
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<ProductVariation>("luxe");
  const [selectedFormat, setSelectedFormat] = useState<PackageFormat>("bottle-5");

  const currentProduct = products.find(p => p.id === selectedProduct) || products[0];

  const handleOrder = () => {
    toast.success("Contact us for ordering information", {
      description: "Visit our Contact page or Wholesale Inquiry form"
    });
  };

  const getCurrentImage = () => {
    switch (selectedFormat) {
      case "bottle-5": return currentProduct.bottleImage;
      case "mylar-1": return currentProduct.mylar1Image;
      case "mylar-2": return currentProduct.mylar2Image;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-red-950 to-black text-white">
      {/* Header */}
      <header className="border-b border-amber-900/30 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-amber-400 hover:text-amber-300">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500">
            DRAGON CHASERS
          </h1>
          <Link href="/wholesale">
            <Button 
              variant="outline" 
              size="sm"
              className="border-amber-600 text-amber-400 hover:bg-amber-950"
            >
              Wholesale
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Legal Badge */}
        <div className="text-center mb-12">
          <div className="inline-block px-8 py-3 bg-amber-500/20 border border-amber-500/50 rounded-full">
            <span className="text-amber-300 text-lg font-semibold tracking-wider">✓ LEGAL IN ALL 50 STATES • NO KRATOM</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Product Selection */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold text-amber-400">Select Variety</h2>
                <div className="space-y-3">
                  {products.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => setSelectedProduct(product.id)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        selectedProduct === product.id
                          ? "border-amber-500 bg-amber-950/30"
                          : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                      }`}
                    >
                      <div className={`font-bold ${product.accentColor} mb-1`}>{product.name}</div>
                      <div className="text-sm text-gray-400">{product.tagline}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold text-amber-400">Package Size</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedFormat("bottle-5")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedFormat === "bottle-5"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-white mb-1">
                      <Package className="w-4 h-4" />
                      Bottle - 5 Tablets
                    </div>
                    <div className="text-sm text-gray-400">Premium home supply</div>
                  </button>
                  <button
                    onClick={() => setSelectedFormat("mylar-1")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedFormat === "mylar-1"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-white mb-1">
                      <Layers className="w-4 h-4" />
                      Single Pack - 1 Tablet
                    </div>
                    <div className="text-sm text-gray-400">Try it first</div>
                  </button>
                  <button
                    onClick={() => setSelectedFormat("mylar-2")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedFormat === "mylar-2"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-white mb-1">
                      <Layers className="w-4 h-4" />
                      Travel Pack - 2 Tablets
                    </div>
                    <div className="text-sm text-gray-400">Perfect for on-the-go</div>
                  </button>
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={handleOrder}
              className="w-full bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold py-6 text-lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Order Now
            </Button>
          </div>

          {/* Main Content - Product Details */}
          <div className="lg:col-span-2">
            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-8">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-bold text-white mb-2">{currentProduct.name}</h2>
                    <p className={`text-xl ${currentProduct.accentColor} mb-6`}>{currentProduct.tagline}</p>
                  </div>

                  <Tabs defaultValue="experience" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                      <TabsTrigger value="experience">The Experience</TabsTrigger>
                      <TabsTrigger value="product">Product</TabsTrigger>
                      <TabsTrigger value="effects">Effects</TabsTrigger>
                    </TabsList>

                    <TabsContent value="experience" className="mt-6 space-y-6">
                      <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 text-lg leading-relaxed">
                          {currentProduct.experience}
                        </p>
                      </div>
                      
                      <div className="bg-amber-950/30 border border-amber-900/50 rounded-lg p-6">
                        <h4 className="text-amber-400 font-semibold mb-3 text-lg">What to Expect</h4>
                        <p className="text-gray-300 leading-relaxed">
                          Within 20-40 minutes, you'll begin to feel a gentle warmth spreading through your body. 
                          Muscles relax, breathing deepens, and a sense of profound peace settles over you. 
                          The world softens at the edges. Time becomes less urgent. This is the dragon's embrace—
                          the legendary sensation that inspired centuries of reverence.
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="product" className="mt-6">
                      <div className="relative aspect-[3/4] rounded-lg bg-gradient-to-br from-gray-900 to-black p-8 flex items-center justify-center overflow-hidden mb-6">
                        <img 
                          src={getCurrentImage()} 
                          alt={currentProduct.name}
                          className="max-w-full max-h-full object-contain drop-shadow-2xl"
                        />
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-800/50 rounded-lg p-4">
                          <h4 className="font-semibold text-amber-400 mb-2">Ingredients</h4>
                          <p className="text-sm text-gray-300">Proprietary alkaloid blend</p>
                          <p className="text-xs text-gray-400 mt-1">Contains NO Kratom</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-4">
                          <h4 className="font-semibold text-amber-400 mb-2">Dosage</h4>
                          <p className="text-sm text-gray-300">1 tablet per serving</p>
                          <p className="text-xs text-gray-400 mt-1">Effects last 4-6 hours</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-4">
                          <h4 className="font-semibold text-amber-400 mb-2">Legal Status</h4>
                          <p className="text-sm text-gray-300">100% Legal nationwide</p>
                          <p className="text-xs text-gray-400 mt-1">All 50 states</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-lg p-4">
                          <h4 className="font-semibold text-amber-400 mb-2">Storage</h4>
                          <p className="text-sm text-gray-300">Cool, dry place</p>
                          <p className="text-xs text-gray-400 mt-1">Away from direct sunlight</p>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="effects" className="mt-6">
                      <div className="space-y-4">
                        <h3 className="text-2xl font-semibold text-amber-400">Primary Effects</h3>
                        <div className="grid gap-3">
                          {currentProduct.effects.map((effect, index) => (
                            <div key={index} className="flex items-center gap-3 bg-gray-800/50 rounded-lg p-4">
                              <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                              <span className="text-gray-300">{effect}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-8 bg-red-950/30 border border-red-900/50 rounded-lg p-6">
                          <h4 className="text-red-400 font-semibold mb-3">Important Information</h4>
                          <ul className="text-sm text-gray-300 space-y-2">
                            <li>• Do not operate heavy machinery or drive while under the influence</li>
                            <li>• Not recommended for pregnant or nursing individuals</li>
                            <li>• Consult a healthcare professional if you have medical conditions</li>
                            <li>• Keep out of reach of children</li>
                            <li>• For adult use only (21+)</li>
                          </ul>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-amber-900/30 bg-black/80 py-8 px-8 mt-16">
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
