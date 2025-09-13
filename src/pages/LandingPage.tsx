import { Link } from "react-router-dom";
import { Heart, Search, Shield, CheckCircle, Users, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-blockchain.jpg";

const LandingPage = () => {
  const steps = [
    {
      icon: Heart,
      title: "Donate",
      description: "Choose a campaign and donate with your crypto wallet in just a few taps.",
    },
    {
      icon: Search,
      title: "Track",
      description: "Follow your donation in real-time using blockchain technology.",
    },
    {
      icon: CheckCircle,
      title: "Impact",
      description: "See exactly how your contribution makes a difference.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Regular Donor",
      content: "Finally, I can see exactly where my money goes. The transparency is incredible.",
    },
    {
      name: "David Martinez",
      role: "NGO Director",
      content: "SecureFund has increased our donor trust by 300%. It's a game-changer.",
    },
    {
      name: "Emma Thompson",
      role: "Blockchain Enthusiast",
      content: "Love how easy it is to donate and track everything on the blockchain.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="trust-badge mb-6 inline-flex">
                <Shield className="w-4 h-4" />
                Blockchain Verified
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Transparent Giving with{" "}
                <span className="bg-gradient-to-r from-white to-trust-light bg-clip-text text-transparent">
                  Blockchain
                </span>
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Track every donation in real-time. See exactly how your contributions make an impact. 
                Trust through transparency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="btn-gradient text-lg px-8" asChild>
                  <Link to="/donate">
                    Donate Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10 text-lg px-8"
                  asChild
                >
                  <Link to="/track">Track Donation</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Blockchain Donation Platform"
                className="w-full h-auto rounded-2xl shadow-trust animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How SecureFund Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to transparent, secure giving
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={index} className="feature-card text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="trust-badge mb-4 inline-flex">
              <Users className="w-4 h-4" />
              100+ Donors Trust SecureFund
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted by Donors Worldwide
            </h2>
            <div className="flex justify-center items-center gap-8 text-muted-foreground mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">$50K+</div>
                <div className="text-sm">Donated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-trust">100%</div>
                <div className="text-sm">Transparent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm">Tracking</div>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="feature-card">
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Make a Transparent Impact?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join hundreds of donors who trust SecureFund for transparent giving.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8" asChild>
            <Link to="/donate">
              Start Donating Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-trust bg-clip-text text-transparent">
                  SecureFund
                </span>
              </div>
              <p className="text-muted-foreground">
                Transparent giving with blockchain technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/donate" className="hover:text-foreground transition-colors">Donate</Link></li>
                <li><Link to="/track" className="hover:text-foreground transition-colors">Track</Link></li>
                <li><Link to="/admin" className="hover:text-foreground transition-colors">For NGOs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/about" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
                <li><Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Developer</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="https://github.com/securefund" className="hover:text-foreground transition-colors">GitHub</a></li>
                <li><a href="/docs" className="hover:text-foreground transition-colors">API Docs</a></li>
                <li><a href="/whitepaper" className="hover:text-foreground transition-colors">Whitepaper</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 SecureFund. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;