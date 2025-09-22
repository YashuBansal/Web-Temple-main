import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Cloud, Server, Shield, Zap } from "lucide-react";
import { useEffect } from "react";

export default function ECommerceDevelopment() {
  useEffect(() => {
      document.title = "Services | Web Temple";
    }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom text-center relative z-10 space-y-12">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold">
                <span className="text-primary">eCommerce</span> Development
              </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Scale your business with secure, reliable cloud infrastructure 
              and migration services that reduce costs and improve performance.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Cloud className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Cloud Migration</span>
            </div>
            <div className="text-center">
              <Server className="h-12 w-12 text-secondary mx-auto mb-2" />
              <span className="text-sm">Infrastructure</span>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-accent mx-auto mb-2" />
              <span className="text-sm">Security</span>
            </div>
            <div className="text-center">
              <Zap className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Performance</span>
            </div>
          </div>
          <Button variant="outline" className="btn-outline">Get Started</Button>
        </div>
      </section>

      <section className="section-padding bg-foreground">
        <div className="container-custom space-y-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Cloud Migration", description: "Seamless migration of your applications to the cloud" },
              { title: "Infrastructure as Code", description: "Automated, scalable cloud infrastructure management" },
              { title: "DevOps Services", description: "Streamlined development and deployment processes" },
              { title: "Cloud Security", description: "Comprehensive security for your cloud environment" },
              { title: "Monitoring & Support", description: "24/7 monitoring and technical support services" },
              { title: "Cost Optimization", description: "Optimize cloud costs while maintaining performance" }
            ].map((service) => (
              <div key={service.title} className="card-glass p-8 hover-lift">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        <div className="container-custom text-center  pt-2">
          <h2 className="text-4xl font-bold text-primary mb-4">Ready to Build Your eCommerce Site?</h2>
          <Button variant="outline" className="btn-outline">Contact Us</Button>
        </div>
        </div>
      </section>
    </Layout>
  );
}