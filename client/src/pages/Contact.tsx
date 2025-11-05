import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Home, Mail, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent!", {
      description: "We'll get back to you as soon as possible"
    });
    // In production, this would send to backend
    setFormData({ name: "", email: "", subject: "", message: "" });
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
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Questions about Dragon Chasers? Want to learn more about our products? 
              We're here to help guide you on your journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-gradient-to-br from-red-950/50 to-black border-amber-900/30">
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-bold text-amber-400">Email Us</h3>
                <p className="text-sm text-gray-300">info@dragonchasers.com</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-950/50 to-black border-amber-900/30">
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-bold text-amber-400">Response Time</h3>
                <p className="text-sm text-gray-300">Within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-950/50 to-black border-amber-900/30">
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 mx-auto bg-amber-500/20 rounded-full flex items-center justify-center">
                  <Home className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-bold text-amber-400">Business Hours</h3>
                <p className="text-sm text-gray-300">Mon-Fri, 9AM-6PM PST</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-gray-900/50 border-amber-900/30">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-amber-400 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-300">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Your name"
                    />
                  </div>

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
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-gray-300">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-gray-800 border-gray-700 text-white"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-300">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="bg-gray-800 border-gray-700 text-white min-h-[200px]"
                    placeholder="Tell us what's on your mind..."
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-500 hover:to-red-600 text-white font-semibold py-6 text-lg"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-amber-400 mb-8">Common Questions</h2>
            <div className="space-y-4">
              <Card className="bg-gray-900/50 border-amber-900/30">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-2">Is Dragon Chasers really legal?</h3>
                  <p className="text-gray-300">
                    Yes! Dragon Chasers is 100% legal in all 50 states. Our proprietary alkaloid blend 
                    contains no Kratom or any controlled substances. No prescriptions needed.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-amber-900/30">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-2">What does it feel like?</h3>
                  <p className="text-gray-300">
                    Users report a warm, relaxing sensation similar to the legendary opium den experience—
                    deep physical relaxation, gentle euphoria, and profound tranquility. Effects typically 
                    last 4-6 hours.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-amber-900/30">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-2">How do I choose which variety?</h3>
                  <p className="text-gray-300">
                    Each variety offers a unique experience. Luxe Opium Den is our classic, richest option. 
                    Mystic Dragon is more intense and contemplative. Imperial Apothecary is balanced and traditional. 
                    Dark Elegance is smooth and sophisticated. Try our single-tablet packs to find your favorite!
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-amber-900/30">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-2">Do you ship nationwide?</h3>
                  <p className="text-gray-300">
                    Yes! We ship to all 50 states. Contact us for current shipping options and wholesale opportunities.
                  </p>
                </CardContent>
              </Card>
            </div>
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
