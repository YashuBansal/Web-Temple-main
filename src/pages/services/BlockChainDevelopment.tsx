import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, Search, Share2 } from "lucide-react";
import { useEffect } from "react";

export default function BlockChainDevelopment() {
  useEffect(() => {
      document.title = "Services | Web Temple";
    }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom text-center relative z-10 space-y-12">
          <div className="space-y-6">
          <h1 className="text-4xl lg:text-6xl font-bold">
            <span className="text-primary">BlockChain</span> Development
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Grow your business online with data-driven marketing strategies 
            that increase visibility, engagement, and conversions.
          </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Search className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">SEO</span>
            </div>
            <div className="text-center">
              <Share2 className="h-12 w-12 text-secondary mx-auto mb-2" />
              <span className="text-sm">Social Media</span>
            </div>
            <div className="text-center">
              <Target className="h-12 w-12 text-accent mx-auto mb-2" />
              <span className="text-sm">PPC Advertising</span>
            </div>
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Analytics</span>
            </div>
          </div>
          <Button variant="outline" className="btn-outline">Get Started</Button>
        </div>
      </section>

      <section className="section-padding bg-foreground">
        <div className="container-custom space-y-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Search Engine Optimization", description: "Improve your search rankings and organic traffic" },
              { title: "Pay-Per-Click Advertising", description: "Targeted advertising campaigns for immediate results" },
              { title: "Social Media Marketing", description: "Build brand awareness and engage your audience" },
              { title: "Content Marketing", description: "Create valuable content that drives engagement" },
              { title: "Email Marketing", description: "Nurture leads with personalized email campaigns" },
              { title: "Analytics & Reporting", description: "Track performance and optimize your strategies" }
            ].map((service) => (
              <div key={service.title} className="card-glass p-8 hover-lift">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="container-custom text-center pt-2">
          <h2 className="text-4xl font-bold text-primary mb-4">Ready to Grow Your Online Presence?</h2>
          <Button variant="outline" className="btn-outline">Contact Us</Button>
        </div>
        </div>
      </section>
    </Layout>
  );
}