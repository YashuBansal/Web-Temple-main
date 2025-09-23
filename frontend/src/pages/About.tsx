import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Users, Target, Award, Heart, MapPin, Calendar } from "lucide-react";

const team = [
  {
    name: "John Smith",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "Visionary leader with 15+ years in tech industry"
  },
  {
    name: "Sarah Wilson",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612c3b4?w=300&h=300&fit=crop&crop=face",
    bio: "Expert in software architecture and emerging technologies"
  },
  {
    name: "Michael Brown",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "Award-winning designer with passion for user experience"
  },
  {
    name: "Emily Davis",
    role: "Lead Developer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    bio: "Full-stack expert specializing in modern frameworks"
  }
];

const timeline = [
  { year: "2015", event: "Company Founded", description: "Started with a vision to transform digital experiences" },
  { year: "2017", event: "First 100 Projects", description: "Reached milestone of 100 successful projects" },
  { year: "2019", event: "International Expansion", description: "Expanded services to global markets" },
  { year: "2021", event: "AI Integration", description: "Pioneered AI-powered solutions for clients" },
  { year: "2023", event: "Industry Recognition", description: "Awarded 'Best Digital Agency' for excellence" },
  { year: "2024", event: "500+ Projects", description: "Celebrating over 500 successful project deliveries" }
];

export default function About() {
  useEffect(() => {
    document.title = "About Us | Web Temple";
  }, []);
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-bg section-padding min-h-[calc(100vh-5rem)]">
        <div className="container-custom text-center pb-12">
          <h1 className="text-5xl lg:text-7xl font-bold mb-8">
            About <span className="text-primary">Web Temple</span>
          </h1>
          <p className="text-xl text-foreground max-w-4xl mx-auto">
            We're passionate about creating innovative digital solutions that transform businesses 
            and empower them to achieve their goals in the digital age.
          </p>
        </div>

        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="card-glass-secondary p-12 hover-lift">
              <Target className="h-12 w-12 text-primary mb-6" />
              <h2 className="text-3xl font-bold mb-6 text-background">Our Mission</h2>
              <p className="text-lg text-background">
                To empower businesses with innovative technology solutions that drive growth, 
                efficiency, and success in an increasingly digital world.
              </p>
            </div>
            <div className="card-glass-secondary p-12 hover-lift">
              <Heart className="h-12 w-12 text-secondary mb-6" />
              <h2 className="text-3xl font-bold mb-6 text-background">Our Vision</h2>
              <p className="text-lg text-background">
                To be the leading digital transformation partner, known for exceptional 
                quality, innovation, and client success across the globe.
              </p>
            </div>
          </div>
        </div>
      </section>
      

      {/* Company Timeline */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-primary">
              Our Journey
            </h2>
            <p className="text-xl text-background">
              From humble beginnings to industry leadership
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timeline.map((item, index) => (
              <div key={item.year} className="card-glass p-8 hover-lift">
                <div className="flex items-center mb-4">
                  <Calendar className="h-6 w-6 text-primary mr-3" />
                  <span className="text-2xl font-bold text-gradient-primary">{item.year}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.event}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-primary">
              Meet Our Team
            </h2>
            <p className="text-xl text-foreground">
              The talented individuals behind our success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={member.name} className="card-glass-secondary p-8 text-center hover-lift">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2 text-background">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-background">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-primary">
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card-glass p-8 text-center hover-lift">
              <Award className="h-12 w-12 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Excellence</h3>
              <p className="text-muted-foreground">
                We strive for perfection in every project we undertake
              </p>
            </div>
            <div className="card-glass p-8 text-center hover-lift">
              <Users className="h-12 w-12 text-secondary mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Collaboration</h3>
              <p className="text-muted-foreground">
                Working together to achieve extraordinary results
              </p>
            </div>
            <div className="card-glass p-8 text-center hover-lift">
              <Target className="h-12 w-12 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                Embracing new technologies and creative solutions
              </p>
            </div>
            <div className="card-glass p-8 text-center hover-lift">
              <Heart className="h-12 w-12 text-secondary mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Integrity</h3>
              <p className="text-muted-foreground">
                Honest, transparent relationships with all stakeholders
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}