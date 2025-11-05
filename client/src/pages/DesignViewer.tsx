import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Home, Printer, Package, Layers } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

type PackageFormat = "bottle-5" | "mylar-1" | "mylar-2";
type DesignVariation = "luxe" | "mystic" | "imperial" | "dark";

interface DesignConfig {
  id: DesignVariation;
  name: string;
  description: string;
  dragonAsset: string;
  backgroundColor: string;
  accentColor: string;
  textColor: string;
  bottleImage: string;
  mylar1Image: string;
  mylar2Image: string;
  productLineup: string;
}

const designs: DesignConfig[] = [
  {
    id: "luxe",
    name: "Luxe Opium Den",
    description: "Deep red and black with ornate gold dragon centerpiece. Vintage apothecary label style with rich, luxurious aesthetics.",
    dragonAsset: "/assets/dragon_luxe_red_gold.png",
    backgroundColor: "from-red-950 via-black to-red-900",
    accentColor: "text-amber-400",
    textColor: "text-amber-100",
    bottleImage: "/bottles/bottle_luxe_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_luxe_1count.png",
    mylar2Image: "/mylar_packs/mylar_luxe_2count.png",
    productLineup: "/product_shots/product_lineup_luxe.png"
  },
  {
    id: "mystic",
    name: "Mystic Dragon",
    description: "Pure black background with golden serpentine dragon. Smoke and cloud elements create a mysterious, powerful presence.",
    dragonAsset: "/assets/dragon_black_gold.png",
    backgroundColor: "from-black via-gray-900 to-black",
    accentColor: "text-yellow-400",
    textColor: "text-gray-100",
    bottleImage: "/bottles/bottle_mystic_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_mystic_1count.png",
    mylar2Image: "/mylar_packs/mylar_mystic_2count.png",
    productLineup: "/product_shots/product_lineup_mystic.png"
  },
  {
    id: "imperial",
    name: "Imperial Apothecary",
    description: "Aged paper aesthetic with traditional medicine label styling. Red and gold ornamental frames with vintage Chinese typography influence.",
    dragonAsset: "/assets/dragon_vintage_sepia.png",
    backgroundColor: "from-amber-100 via-yellow-50 to-amber-100",
    accentColor: "text-red-700",
    textColor: "text-amber-900",
    bottleImage: "/bottles/bottle_imperial_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_imperial_1count.png",
    mylar2Image: "/mylar_packs/mylar_imperial_2count.png",
    productLineup: "/product_shots/product_lineup_imperial.png"
  },
  {
    id: "dark",
    name: "Dark Elegance",
    description: "Contemporary luxury interpretation with purple-black gradient. Silver dragon with subtle Asian motifs for modern sophistication.",
    dragonAsset: "/assets/dragon_purple_silver.png",
    backgroundColor: "from-purple-950 via-black to-purple-900",
    accentColor: "text-purple-300",
    textColor: "text-purple-100",
    bottleImage: "/bottles/bottle_dark_5tablet.png",
    mylar1Image: "/mylar_packs/mylar_dark_1count.png",
    mylar2Image: "/mylar_packs/mylar_dark_2count.png",
    productLineup: "/product_shots/product_lineup_dark.png"
  }
];

const formatLabels = {
  "bottle-5": "Tube Bottle (5 Tablets)",
  "mylar-1": "Mylar Pack (1 Tablet)",
  "mylar-2": "Mylar Pack (2 Tablets)"
};

export default function DesignViewer() {
  const [selectedDesign, setSelectedDesign] = useState<DesignVariation>("luxe");
  const [packageFormat, setPackageFormat] = useState<PackageFormat>("bottle-5");

  const currentDesign = designs.find(d => d.id === selectedDesign) || designs[0];

  const handleDownload = (format: string) => {
    toast.success(`Downloading ${currentDesign.name} - ${formatLabels[packageFormat]} as ${format}`);
  };

  const handlePrintPreview = () => {
    toast.info("Opening print preview with die lines and specifications");
  };

  const getCurrentImage = () => {
    switch (packageFormat) {
      case "bottle-5": return currentDesign.bottleImage;
      case "mylar-1": return currentDesign.mylar1Image;
      case "mylar-2": return currentDesign.mylar2Image;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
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
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={handlePrintPreview}
              className="border-amber-600 text-amber-400 hover:bg-amber-950"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print Preview
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Design Selection */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-semibold text-amber-400">Design Variations</h2>
                <div className="space-y-3">
                  {designs.map((design) => (
                    <button
                      key={design.id}
                      onClick={() => setSelectedDesign(design.id)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        selectedDesign === design.id
                          ? "border-amber-500 bg-amber-950/30"
                          : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                      }`}
                    >
                      <div className="font-semibold text-white mb-1">{design.name}</div>
                      <div className="text-sm text-gray-400 line-clamp-2">{design.description}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-semibold text-amber-400">Package Format</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => setPackageFormat("bottle-5")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      packageFormat === "bottle-5"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-white mb-1">
                      <Package className="w-4 h-4" />
                      Tube Bottle (5 Tablets)
                    </div>
                    <div className="text-sm text-gray-400">Premium retail packaging</div>
                  </button>
                  <button
                    onClick={() => setPackageFormat("mylar-1")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      packageFormat === "mylar-1"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-white mb-1">
                      <Layers className="w-4 h-4" />
                      Mylar Pack (1 Tablet)
                    </div>
                    <div className="text-sm text-gray-400">Single-serve convenience</div>
                  </button>
                  <button
                    onClick={() => setPackageFormat("mylar-2")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      packageFormat === "mylar-2"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-white mb-1">
                      <Layers className="w-4 h-4" />
                      Mylar Pack (2 Tablets)
                    </div>
                    <div className="text-sm text-gray-400">Travel/trial pack</div>
                  </button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-6 space-y-3">
                <h2 className="text-xl font-semibold text-amber-400 mb-4">Export Options</h2>
                <Button 
                  onClick={() => handleDownload("PDF")}
                  className="w-full bg-amber-600 hover:bg-amber-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF (CMYK)
                </Button>
                <Button 
                  onClick={() => handleDownload("AI")}
                  variant="outline"
                  className="w-full border-amber-600 text-amber-400 hover:bg-amber-950"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download AI (Vector)
                </Button>
                <Button 
                  onClick={() => handleDownload("PNG")}
                  variant="outline"
                  className="w-full border-amber-600 text-amber-400 hover:bg-amber-950"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PNG (Preview)
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Design Preview */}
          <div className="lg:col-span-2">
            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">{currentDesign.name}</h2>
                    <p className="text-gray-400">{currentDesign.description}</p>
                    <p className="text-sm text-amber-400 mt-2">Format: {formatLabels[packageFormat]}</p>
                  </div>

                  <Tabs defaultValue="product" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                      <TabsTrigger value="product">Product Shot</TabsTrigger>
                      <TabsTrigger value="lineup">Full Lineup</TabsTrigger>
                      <TabsTrigger value="specs">Specifications</TabsTrigger>
                    </TabsList>

                    <TabsContent value="product" className="mt-6">
                      <div className="relative aspect-[3/4] rounded-lg bg-gradient-to-br from-gray-900 to-black p-8 flex items-center justify-center overflow-hidden">
                        <img 
                          src={getCurrentImage()} 
                          alt={`${currentDesign.name} - ${formatLabels[packageFormat]}`}
                          className="max-w-full max-h-full object-contain drop-shadow-2xl"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="lineup" className="mt-6">
                      <div className="relative aspect-[16/9] rounded-lg bg-gradient-to-br from-gray-900 to-black p-8 flex items-center justify-center overflow-hidden">
                        <img 
                          src={currentDesign.productLineup} 
                          alt={`${currentDesign.name} - Complete Product Lineup`}
                          className="w-full h-full object-contain drop-shadow-2xl"
                        />
                      </div>
                      <div className="mt-4 p-4 bg-gray-800 rounded-lg">
                        <h4 className="font-semibold text-amber-400 mb-2">Complete Product Family</h4>
                        <p className="text-sm text-gray-300">
                          All three package formats shown together: 5-tablet tube bottle, single-count mylar pack, and 2-count mylar tear pack.
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="specs" className="mt-6">
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-800 rounded-lg">
                          <h4 className="font-semibold text-amber-400 mb-3">Package Specifications</h4>
                          {packageFormat === "bottle-5" && (
                            <div className="space-y-2 text-sm text-gray-300">
                              <p><strong>Format:</strong> Tube-style bottle</p>
                              <p><strong>Capacity:</strong> 5 tablets</p>
                              <p><strong>Material:</strong> HDPE or PET plastic</p>
                              <p><strong>Diameter:</strong> Optimized to tablet size (~25-30mm)</p>
                              <p><strong>Height:</strong> Approximately 100-120mm</p>
                              <p><strong>Label:</strong> Full-wrap with metallic foil stamping</p>
                              <p><strong>Cap:</strong> Screw cap or snap cap</p>
                            </div>
                          )}
                          {packageFormat === "mylar-1" && (
                            <div className="space-y-2 text-sm text-gray-300">
                              <p><strong>Format:</strong> Flat mylar tear pack</p>
                              <p><strong>Capacity:</strong> 1 tablet</p>
                              <p><strong>Finished Size:</strong> 60mm × 90mm</p>
                              <p><strong>With Bleed:</strong> 66mm × 96mm</p>
                              <p><strong>Material:</strong> Metallized PET/PE laminate</p>
                              <p><strong>Thickness:</strong> 100-120 microns</p>
                              <p><strong>Seal:</strong> Three-side heat seal, 5mm seal area</p>
                              <p><strong>Features:</strong> Tear notch, metallic foil finish</p>
                            </div>
                          )}
                          {packageFormat === "mylar-2" && (
                            <div className="space-y-2 text-sm text-gray-300">
                              <p><strong>Format:</strong> Flat mylar tear pack</p>
                              <p><strong>Capacity:</strong> 2 tablets</p>
                              <p><strong>Finished Size:</strong> 80mm × 120mm</p>
                              <p><strong>With Bleed:</strong> 86mm × 126mm</p>
                              <p><strong>Material:</strong> Metallized PET/PE laminate</p>
                              <p><strong>Thickness:</strong> 100-120 microns</p>
                              <p><strong>Seal:</strong> Three-side heat seal, 5mm seal area</p>
                              <p><strong>Features:</strong> Tear notch, metallic foil finish</p>
                            </div>
                          )}
                        </div>

                        <div className="p-4 bg-gray-800 rounded-lg">
                          <h4 className="font-semibold text-amber-400 mb-3">Print Specifications</h4>
                          <div className="space-y-2 text-sm text-gray-300">
                            <p><strong>Color Mode:</strong> CMYK + Spot Colors (Pantone)</p>
                            <p><strong>Resolution:</strong> 300 DPI minimum</p>
                            <p><strong>Bleed:</strong> 3mm on all sides</p>
                            <p><strong>File Format:</strong> PDF/X-4 or Adobe Illustrator (.ai)</p>
                            <p><strong>Fonts:</strong> All outlined/converted to paths</p>
                            <p><strong>Special Finishes:</strong> Metallic foil stamping, spot UV</p>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-700">
                    <div className="text-center">
                      <div className={`text-lg font-bold ${currentDesign.accentColor}`}>CMYK</div>
                      <div className="text-xs text-gray-400">Color Mode</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-lg font-bold ${currentDesign.accentColor}`}>300 DPI</div>
                      <div className="text-xs text-gray-400">Resolution</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-lg font-bold ${currentDesign.accentColor}`}>3mm</div>
                      <div className="text-xs text-gray-400">Bleed</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-lg font-bold ${currentDesign.accentColor}`}>Foil</div>
                      <div className="text-xs text-gray-400">Finish</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
