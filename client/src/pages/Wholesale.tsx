import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Home, Building2, Package, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

export default function Wholesale() {
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    businessType: "",
    location: "",
    estimatedVolume: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Wholesale inquiry submitted!", {
      description: "We'll contact you within 24-48 hours"
    });
    // In production, this would send to backend
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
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
          <Link href="/products">
            <Button 
              variant="outline" 
              size="sm"
              className="border-amber-600 text-amber-400 hover:bg-amber-950"
            >
              Products
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-block px-8 py-3 bg-amber-500/20 border border-amber-500/50 rounded-full mb-6">
              <span className="text-amber-300 text-lg font-semibold tracking-wider">WHOLESALE OPPORTUNITIES</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500 mb-6">
              Partner With Dragon Chasers
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Join the revolution in legal relaxation. Bring the legendary Dragon Chasers experience 
              to your customers and tap into the fastest-growing segment of the wellness market.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-gradient-to-br from-red-950/50 to-black border-amber-900/30">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">High Margins</h3>
                <p className="text-gray-300">
                  Competitive wholesale pricing with excellent profit potential. Premium positioning 
                  allows for strong retail markups.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-950/50 to-black border-amber-900/30">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                  <Package className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Premium Product</h3>
                <p className="text-gray-300">
                  Stunning packaging, proprietary formulation, and a product that sells itself. 
                  Four distinct varieties to appeal to different customers.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-950/50 to-black border-amber-900/30">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-amber-400">Full Support</h3>
                <p className="text-gray-300">
                  Marketing materials, display fixtures, staff training, and dedicated account management. 
                  We set you up for success.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Form Section */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Info */}
            <div className="space-y-8">
              <Card className="bg-gray-900/50 border-amber-900/30">
                <CardContent className="p-8 space-y-6">
                  <h2 className="text-3xl font-bold text-amber-400">Who We Work With</h2>
                  <div className="space-y-4 text-gray-300">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">Smoke Shops & Head Shops</h4>
                        <p className="text-sm">Perfect addition to your alternative wellness offerings</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">Wellness & Supplement Stores</h4>
                        <p className="text-sm">Premium positioning alongside high-end supplements</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">Convenience Stores</h4>
                        <p className="text-sm">High-margin impulse purchase at checkout</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">Online Retailers</h4>
                        <p className="text-sm">Dropship or bulk purchase options available</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">Distributors</h4>
                        <p className="text-sm">Volume pricing for regional and national distribution</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-amber-900/30">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-amber-400 mb-4">What's Included</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> Competitive wholesale pricing tiers
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> All four product variations available
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> Multiple package formats (bottles, singles, 2-packs)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> Point-of-sale display materials
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> Marketing collateral and product education
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> Dedicated account representative
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> Fast shipping and reliable inventory
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Form */}
            <Card className="bg-gray-900/50 border-amber-900/30">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-amber-400 mb-6">Request Information</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="businessName" className="text-gray-300">Business Name *</Label>
                    <Input
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      required
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Your business name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactName" className="text-gray-300">Contact Name *</Label>
                    <Input
                      id="contactName"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      required
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="email@business.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-300">Phone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessType" className="text-gray-300">Business Type *</Label>
                    <Input
                      id="businessType"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      required
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="e.g., Smoke shop, Convenience store, Distributor"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-gray-300">Location (City, State) *</Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Los Angeles, CA"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="estimatedVolume" className="text-gray-300">Estimated Monthly Volume</Label>
                    <Input
                      id="estimatedVolume"
                      name="estimatedVolume"
                      value={formData.estimatedVolume}
                      onChange={handleChange}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="e.g., 100-500 units"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-300">Additional Information</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-gray-800 border-gray-700 text-white min-h-[120px]"
                      placeholder="Tell us about your business and what you're looking for..."
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold py-6 text-lg"
                  >
                    Submit Wholesale Inquiry
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    We typically respond within 24-48 hours. All inquiries are confidential.
                  </p>
                </form>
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
        </div>
      </footer>
    </div>
  );
}
