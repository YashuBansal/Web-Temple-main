import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Palette, Users, Eye, Lightbulb } from "lucide-react";
import { useEffect } from "react";

export default function UIUXDesign() {
  useEffect(() => {
      document.title = "Services | Web Temple";
    }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom text-center relative z-10 space-y-12">
          <div className="space-y-6">
          <h1 className="text-4xl lg:text-6xl font-bold">
            <span className="text-primary">UI/UX Design</span> Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto ">
            Create exceptional user experiences with our design expertise. 
            We craft intuitive interfaces that users love and businesses need.
          </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 ">
            <div className="text-center">
              <Palette className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Visual Design</span>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-secondary mx-auto mb-2" />
              <span className="text-sm">User Research</span>
            </div>
            <div className="text-center">
              <Eye className="h-12 w-12 text-accent mx-auto mb-2" />
              <span className="text-sm">Prototyping</span>
            </div>
            <div className="text-center">
              <Lightbulb className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Strategy</span>
            </div>
          </div>
          <Button variant="outline" className="btn-outline">Get Started</Button>
        </div>
      </section>

      <section className="section-padding bg-foreground">
        <div className="container-custom space-y-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "User Experience Design", description: "Research-driven UX design that focuses on user needs" },
              { title: "User Interface Design", description: "Beautiful, functional interfaces that engage users" },
              { title: "Prototyping & Wireframing", description: "Interactive prototypes to validate design concepts" },
              { title: "Design Systems", description: "Scalable design systems for consistent experiences" },
              { title: "Usability Testing", description: "Data-driven insights to optimize user interactions" },
              { title: "Brand Identity", description: "Cohesive visual identity across all touchpoints" }
            ].map((service) => (
              <div key={service.title} className="card-glass p-8 hover-lift">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="container-custom text-center pt-2">
          <h2 className="text-4xl font-bold text-primary mb-4">Ready to Transform Your User Experience?</h2>
          <Button variant="outline" className="btn-outline">Contact Us</Button>
        </div>
        </div>
      </section>
    </Layout>
  );
}