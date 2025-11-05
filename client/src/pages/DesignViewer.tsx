import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Home, Printer } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

type PackageType = "blister-5" | "rip-2";
type DesignVariation = "luxe" | "mystic" | "imperial" | "dark";

interface DesignConfig {
  id: DesignVariation;
  name: string;
  description: string;
  dragonAsset: string;
  backgroundColor: string;
  accentColor: string;
  textColor: string;
}

const designs: DesignConfig[] = [
  {
    id: "luxe",
    name: "Luxe Opium Den",
    description: "Deep red and black with ornate gold dragon centerpiece. Vintage apothecary label style with rich, luxurious aesthetics.",
    dragonAsset: "/assets/dragon_luxe_red_gold.png",
    backgroundColor: "from-red-950 via-black to-red-900",
    accentColor: "text-amber-400",
    textColor: "text-amber-100"
  },
  {
    id: "mystic",
    name: "Mystic Dragon",
    description: "Pure black background with golden serpentine dragon. Smoke and cloud elements create a mysterious, powerful presence.",
    dragonAsset: "/assets/dragon_black_gold.png",
    backgroundColor: "from-black via-gray-900 to-black",
    accentColor: "text-yellow-400",
    textColor: "text-gray-100"
  },
  {
    id: "imperial",
    name: "Imperial Apothecary",
    description: "Aged paper aesthetic with traditional medicine label styling. Red and gold ornamental frames with vintage Chinese typography influence.",
    dragonAsset: "/assets/dragon_vintage_sepia.png",
    backgroundColor: "from-amber-100 via-yellow-50 to-amber-100",
    accentColor: "text-red-700",
    textColor: "text-amber-900"
  },
  {
    id: "dark",
    name: "Dark Elegance",
    description: "Contemporary luxury interpretation with purple-black gradient. Silver dragon with subtle Asian motifs for modern sophistication.",
    dragonAsset: "/assets/dragon_purple_silver.png",
    backgroundColor: "from-purple-950 via-black to-purple-900",
    accentColor: "text-purple-300",
    textColor: "text-purple-100"
  }
];

export default function DesignViewer() {
  const [selectedDesign, setSelectedDesign] = useState<DesignVariation>("luxe");
  const [packageType, setPackageType] = useState<PackageType>("blister-5");

  const currentDesign = designs.find(d => d.id === selectedDesign) || designs[0];

  const handleDownload = (format: string) => {
    toast.success(`Downloading ${currentDesign.name} - ${packageType === "blister-5" ? "5-Tablet Pack" : "2-Tablet Rip Pack"} as ${format}`);
  };

  const handlePrintPreview = () => {
    toast.info("Opening print preview with die lines and bleed marks");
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
                    onClick={() => setPackageType("blister-5")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      packageType === "blister-5"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="font-semibold text-white">5-Tablet Blister Pack</div>
                    <div className="text-sm text-gray-400">Standard retail packaging</div>
                  </button>
                  <button
                    onClick={() => setPackageType("rip-2")}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      packageType === "rip-2"
                        ? "border-amber-500 bg-amber-950/30"
                        : "border-gray-700 hover:border-gray-600 bg-gray-800/30"
                    }`}
                  >
                    <div className="font-semibold text-white">2-Tablet Rip Pack</div>
                    <div className="text-sm text-gray-400">Single-use convenience pack</div>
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
                  </div>

                  <Tabs defaultValue="front" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                      <TabsTrigger value="front">Front View</TabsTrigger>
                      <TabsTrigger value="back">Back View</TabsTrigger>
                      <TabsTrigger value="dieline">Die Lines</TabsTrigger>
                    </TabsList>

                    <TabsContent value="front" className="mt-6">
                      <div className={`relative aspect-[4/3] rounded-lg bg-gradient-to-br ${currentDesign.backgroundColor} p-8 flex items-center justify-center overflow-hidden`}>
                        {/* Decorative border */}
                        <div className="absolute inset-4 border-2 border-current opacity-20 rounded-lg"
                          style={{ borderImage: "url(/assets/ornamental_border_gold.png) 30 round" }}
                        ></div>
                        
                        {/* Dragon centerpiece */}
                        <div className="relative z-10 flex flex-col items-center space-y-6">
                          <img 
                            src={currentDesign.dragonAsset} 
                            alt={currentDesign.name}
                            className="w-64 h-64 object-contain drop-shadow-2xl"
                          />
                          <div className="text-center space-y-2">
                            <h3 className={`text-4xl font-bold tracking-widest ${currentDesign.accentColor}`}>
                              DRAGON CHASERS
                            </h3>
                            <p className={`text-sm tracking-wider ${currentDesign.textColor}`}>
                              {packageType === "blister-5" ? "5 TABLETS" : "2 TABLETS"}
                            </p>
                            <p className={`text-xs ${currentDesign.textColor} opacity-70`}>
                              PROPRIETARY ALKALOID BLEND
                            </p>
                          </div>
                        </div>

                        {/* Background texture overlay */}
                        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                          <img src="/assets/cloud_pattern_gold.png" alt="" className="w-full h-full object-cover" />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="back" className="mt-6">
                      <div className={`relative aspect-[4/3] rounded-lg bg-gradient-to-br ${currentDesign.backgroundColor} p-8 overflow-hidden`}>
                        <div className={`relative z-10 space-y-4 ${currentDesign.textColor}`}>
                          <h4 className={`text-2xl font-bold ${currentDesign.accentColor}`}>Product Information</h4>
                          <div className="space-y-2 text-sm">
                            <p><strong>Ingredients:</strong> Proprietary alkaloid blend</p>
                            <p><strong>Contains:</strong> No Kratom</p>
                            <p><strong>Serving Size:</strong> 1 tablet</p>
                            <p><strong>Servings per Package:</strong> {packageType === "blister-5" ? "5" : "2"}</p>
                          </div>
                          <div className="pt-4 space-y-2 text-xs opacity-70">
                            <p><strong>Directions:</strong> Take as directed by healthcare professional.</p>
                            <p><strong>Warning:</strong> Keep out of reach of children. Consult physician before use if pregnant or nursing.</p>
                            <p><strong>Storage:</strong> Store in cool, dry place away from direct sunlight.</p>
                          </div>
                          <div className="pt-6 border-t border-current/20">
                            <p className="text-xs">Manufactured for Dragon Chasers LLC</p>
                            <p className="text-xs">www.dragonchasers.com</p>
                          </div>
                        </div>
                        <div className="absolute bottom-4 right-4 opacity-20">
                          <img src="/assets/cloud_pattern_gold.png" alt="" className="w-32 h-32 object-contain" />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="dieline" className="mt-6">
                      <div className="relative aspect-[4/3] rounded-lg bg-white p-8 flex items-center justify-center">
                        <svg viewBox="0 0 800 600" className="w-full h-full">
                          {/* Die line visualization */}
                          {packageType === "blister-5" ? (
                            <>
                              {/* 5-tablet blister pack outline */}
                              <rect x="50" y="50" width="700" height="500" fill="none" stroke="#FF0000" strokeWidth="2" strokeDasharray="5,5" />
                              <text x="400" y="30" textAnchor="middle" fill="#FF0000" fontSize="14">BLEED LINE (3mm)</text>
                              
                              <rect x="80" y="80" width="640" height="440" fill="none" stroke="#0000FF" strokeWidth="2" />
                              <text x="400" y="540" textAnchor="middle" fill="#0000FF" fontSize="14">CUT LINE</text>
                              
                              {/* Fold lines */}
                              <line x1="400" y1="80" x2="400" y2="520" stroke="#00FF00" strokeWidth="1" strokeDasharray="10,5" />
                              <text x="410" y="300" fill="#00FF00" fontSize="12">FOLD</text>
                              
                              {/* Blister cavities */}
                              {[0, 1, 2, 3, 4].map((i) => (
                                <circle 
                                  key={i}
                                  cx={180 + i * 110} 
                                  cy={300} 
                                  r={40} 
                                  fill="none" 
                                  stroke="#666666" 
                                  strokeWidth="1"
                                />
                              ))}
                              
                              <text x="400" y="580" textAnchor="middle" fill="#333" fontSize="16" fontWeight="bold">
                                5-TABLET BLISTER PACK DIE LINE
                              </text>
                            </>
                          ) : (
                            <>
                              {/* 2-tablet rip pack outline */}
                              <rect x="200" y="100" width="400" height="400" fill="none" stroke="#FF0000" strokeWidth="2" strokeDasharray="5,5" />
                              <text x="400" y="85" textAnchor="middle" fill="#FF0000" fontSize="14">BLEED LINE (3mm)</text>
                              
                              <rect x="230" y="130" width="340" height="340" fill="none" stroke="#0000FF" strokeWidth="2" />
                              <text x="400" y="490" textAnchor="middle" fill="#0000FF" fontSize="14">CUT LINE</text>
                              
                              {/* Perforation line */}
                              <line x1="400" y1="130" x2="400" y2="470" stroke="#FF00FF" strokeWidth="1" strokeDasharray="3,3" />
                              <text x="410" y="300" fill="#FF00FF" fontSize="12">PERFORATION</text>
                              
                              {/* Blister cavities */}
                              <circle cx={320} cy={300} r={50} fill="none" stroke="#666666" strokeWidth="1" />
                              <circle cx={480} cy={300} r={50} fill="none" stroke="#666666" strokeWidth="1" />
                              
                              <text x="400" y="550" textAnchor="middle" fill="#333" fontSize="16" fontWeight="bold">
                                2-TABLET RIP PACK DIE LINE
                              </text>
                            </>
                          )}
                        </svg>
                      </div>
                      <div className="mt-4 p-4 bg-gray-800 rounded-lg">
                        <h4 className="font-semibold text-amber-400 mb-2">Die Line Specifications</h4>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li><span className="text-red-500">■</span> Red dashed line: Bleed area (3mm)</li>
                          <li><span className="text-blue-500">■</span> Blue solid line: Cut line</li>
                          <li><span className="text-green-500">■</span> Green dashed line: Fold line</li>
                          {packageType === "rip-2" && <li><span className="text-purple-500">■</span> Purple dotted line: Perforation</li>}
                          <li><span className="text-gray-500">■</span> Gray circles: Blister cavity positions</li>
                        </ul>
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
                      <div className={`text-lg font-bold ${currentDesign.accentColor}`}>Vector</div>
                      <div className="text-xs text-gray-400">Format</div>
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
