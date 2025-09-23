import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Smartphone, Tablet, Watch, Zap } from "lucide-react";
import { useEffect } from "react";

export default function MobileAppDevelopment() {
  useEffect(() => {
      document.title = "Services | Web Temple";
    }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom relative z-10 text-center space-y-12">
          <div className="space-y-6">
          <h1 className="text-4xl lg:text-6xl font-bold">
            <span className="text-primary">Mobile App</span> Development
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Create powerful mobile applications for iOS and Android that engage users 
            and drive business growth with our expert development team.
          </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 justify-center">
            <div className="text-center">
              <Smartphone className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">iOS & Android</span>
            </div>
            <div className="text-center">
              <Tablet className="h-12 w-12 text-secondary mx-auto mb-2" />
              <span className="text-sm">Tablet Support</span>
            </div>
            <div className="text-center col-span-2 sm:col-span-1">
              <Zap className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Cross-Platform</span>
            </div>
          </div>
          <Button variant="outline" className="btn-outline">Get Started</Button>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-foreground">
        <div className="container-custom space-y-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Native iOS Development", description: "Swift and Objective-C development for optimal performance" },
              { title: "Native Android Development", description: "Kotlin and Java applications for Android ecosystem" },
              { title: "Cross-Platform Development", description: "React Native and Flutter for multi-platform reach" },
              { title: "App Store Optimization", description: "Maximize visibility and downloads on app stores" },
              { title: "Backend Integration", description: "Seamless API integration and cloud connectivity" },
              { title: "Maintenance & Support", description: "Ongoing updates and performance optimization" }
            ].map((service) => (
              <div key={service.title} className="card-glass p-8 hover-lift">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="container-custom text-center text-white pt-2">
            <h2 className="text-4xl font-bold mb-4 text-primary">Ready to Build Your Mobile App?</h2>
            <Button variant="outline" className="btn-outline">Contact Us</Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}