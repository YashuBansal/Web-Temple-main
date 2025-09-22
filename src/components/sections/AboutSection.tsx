import { Award, Users, Target, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Target,
    title: "Mission Driven",
    description: "Empowering businesses through innovative technology solutions that drive real results."
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Staying ahead of technology trends to deliver cutting-edge solutions for our clients."
  },
  {
    icon: Users,
    title: "Client Focused",
    description: "Building long-term partnerships through exceptional service and transparent communication."
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Delivering excellence through rigorous testing, best practices, and continuous improvement."
  }
];

export function AboutSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <h2 className=" text-4xl lg:text-5xl font-bold">
              About <span className="text-primary">Web Temple</span>
            </h2>

            <div className="space-y-6 text-lg text-foreground">
              <p>Founded in 2015, we've been at the forefront of digital innovation, helping businesses worldwide transform their operations through technology.</p>
              <p>Our team of expert developers, designers, and strategists work collaboratively to deliver solutions that not only meet your current needs but scale with your future growth.</p>
              <p>From startups to enterprise organizations, we've successfully delivered over 500 projects across various industries, maintaining a 98% client satisfaction rate.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-primary">
                <Link to="/about">
                Learn More About Us
                </Link>
              </Button>
              <Button variant="outline" className="btn-outline">
                Meet Our Team
              </Button>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={value.title}
                  className="card-glass p-6 hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}