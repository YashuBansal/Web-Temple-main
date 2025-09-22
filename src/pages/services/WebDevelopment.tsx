import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Code, Globe, Rocket, Shield, Zap, Users } from "lucide-react";
import { useEffect } from "react";

export default function WebDevelopment() {
  useEffect(() => {
      document.title = "Services | Web Temple";
    }, []);
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-bg section-padding">
        <div className="container-custom text-center relative z-10 space-y-12">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold">
                <span className="text-primary">Web Development</span> Services
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Build powerful, scalable web applications with cutting-edge technologies 
                that drive business growth and user engagement.
              </p>
            </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <Code className="h-12 w-12 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold">Custom Development</h3>
                </div>
                <div className="text-center">
                  <Globe className="h-12 w-12 text-secondary mx-auto mb-2" />
                  <h3 className="font-semibold">Responsive Design</h3>
                </div>
                <div className="text-center">
                  <Rocket className="h-12 w-12 text-accent mx-auto mb-2" />
                  <h3 className="font-semibold">Performance</h3>
                </div>
                <div className="text-center">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold">Security</h3>
                </div>
              </div>
              <Button variant="outline" className="btn-outline">Get Started</Button>
          </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-primary">Our Web Development Services</h2>
            <p className="text-xl text-background max-w-3xl mx-auto">
              Comprehensive web development solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend Development",
                description: "Modern, responsive user interfaces using React, Vue.js, and Angular",
                technologies: ["React", "Vue.js", "Angular", "TypeScript"]
              },
              {
                title: "Backend Development",
                description: "Robust server-side solutions with Node.js, Python, and cloud technologies",
                technologies: ["Node.js", "Python", "Express", "PostgreSQL"]
              },
              {
                title: "Full-Stack Development",
                description: "End-to-end web application development with seamless integration",
                technologies: ["MERN", "MEAN", "Django", "Laravel"]
              },
              {
                title: "E-commerce Development",
                description: "Custom online stores with payment integration and inventory management",
                technologies: ["Shopify", "WooCommerce", "Magento", "Custom"]
              },
              {
                title: "CMS Development",
                description: "Content management systems for easy website maintenance",
                technologies: ["WordPress", "Drupal", "Strapi", "Custom CMS"]
              },
              {
                title: "Progressive Web Apps",
                description: "App-like experiences that work across all devices and platforms",
                technologies: ["PWA", "Service Workers", "WebAssembly", "Offline Support"]
              }
            ].map((service, index) => (
              <div key={service.title} className="card-glass p-8 hover-lift">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span key={tech} className="pr-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Our Development Process</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "Understanding your requirements and goals" },
              { step: "02", title: "Planning", description: "Creating detailed project roadmap and architecture" },
              { step: "03", title: "Development", description: "Building your application with best practices" },
              { step: "04", title: "Launch", description: "Testing, deployment, and ongoing support" }
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-lg">{phase.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">{phase.title}</h3>
                <p className="text-muted-foreground">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center text-white">
          <h2 className="text-4xl font-bold mb-6 text-primary">Ready to Build Your Web Application?</h2>
          <p className="text-xl mb-8 opacity-90 text-background">
            Let's discuss your project and create something amazing together
          </p>
          <Button variant="outline" className="btn-outline">Contact Us</Button>
        </div>
      </section>
    </Layout>
  );
}