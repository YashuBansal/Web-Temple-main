import { Code, Smartphone, Palette, TrendingUp, Cloud, Blocks, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryDialog } from "../ui/enquiry-dialog";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    features: ["React Native", "Flutter", "Native iOS/Android", "App Store Optimization"],
    color: "from-secondary to-cyan-400",
    href: "/services/mobile-app-development"
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Full-stack web applications with modern frameworks and scalable architecture.",
    features: ["React & Next.js", "Node.js & Python", "Database Design", "API Development"],
    color: "from-primary to-purple-600",
    href: "/services/web-development"
  },
  {
    icon: TrendingUp,
    title: "eCommerce Development",
    description: "Data-driven marketing strategies to grow your online presence.",
    features: ["SEO Optimization", "Social Media", "Content Marketing", "Analytics"],
    color: "from-green-500 to-emerald-600",
    href: "/services/eCommerce-development"
  },
  {
    icon: Blocks,
    title: "BlockChain Development",
    description: "Scalable cloud infrastructure and migration services.",
    features: ["AWS & Azure", "DevOps", "Microservices", "Container Solutions"],
    color: "from-blue-500 to-indigo-600",
    href: "/services/blockchain-development"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that combines aesthetics with functionality.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    color: "from-accent to-pink-500",
    href: "/services/ui-ux-design"
  },
  {
    icon: Bot,
    title: "AI & Machine Learning",
    description: "Intelligent solutions powered by artificial intelligence and ML.",
    features: ["Custom AI Models", "Automation", "Data Analytics", "Predictive Systems"],
    color: "from-purple-500 to-violet-600",
    href: "/services/ai-machine-learning"
  }
];

export function ServicesSection() {
  return (
    <section className="section-padding bg-foreground">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-primary">Our Services</span>
          </h2>
          <p className="text-xl text-surface max-w-3xl mx-auto">
            Comprehensive technology solutions designed to accelerate your business growth 
            and digital transformation journey.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.title}
                className="card-glass p-8 hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                  
                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link to={service.href}>
                  <Button variant="ghost" className="w-full group-hover:bg-muted/50 mt-6">
                    Learn More
                  </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Need a custom solution? Let's discuss your project requirements.
          </p>
            <EnquiryDialog />
        </div>
      </div>
      
    </section>
  );
}