import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { useEffect } from "react";

const categories = ["All", "Web Development", "Mobile Apps", "UI/UX Design", "E-commerce"];

const projects = [
  {
    id: 1,
    title: "TechStart E-commerce Platform",
    category: "E-commerce",
    description: "Complete e-commerce solution with advanced analytics and payment integration",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "HealthCare Mobile App",
    category: "Mobile Apps",
    description: "Patient management system with telemedicine capabilities",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
    technologies: ["React Native", "Firebase", "WebRTC"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "FinTech Dashboard",
    category: "Web Development",
    description: "Real-time financial data visualization and trading platform",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    technologies: ["Vue.js", "Express", "PostgreSQL", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 4,
    title: "Education Learning Platform",
    category: "Web Development",
    description: "Interactive online learning platform with video streaming",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    technologies: ["React", "AWS", "Video.js", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 5,
    title: "Restaurant Booking App",
    category: "Mobile Apps",
    description: "Table reservation system with real-time availability",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    technologies: ["Flutter", "Firebase", "Google Maps API"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    id: 6,
    title: "Corporate Website Redesign",
    category: "UI/UX Design",
    description: "Complete brand redesign and user experience optimization",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    technologies: ["Figma", "Adobe XD", "Prototyping"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
];

export default function Portfolio() {
  useEffect(() => {
    document.title = "Portfolio | Web Temple";
  }, []);
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-bg section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-8">
            Our <span className="text-gradient-primary">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our collection of successful projects that showcase our expertise 
            in delivering innovative digital solutions across various industries.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gradient-primary mb-2">500+</div>
              <div className="text-background">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gradient-secondary mb-2">150+</div>
              <div className="text-background">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gradient-accent mb-2">25+</div>
              <div className="text-background">Industries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gradient-primary mb-2">98%</div>
              <div className="text-background">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="section-padding bg-surface">
        <div className="container-custom">

          {/* Featured Projects */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">
              <span className="text-gradient-primary">Featured Projects</span>
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {projects.filter(project => project.featured).map((project) => (
                <div key={project.id} className="card-glass-secondary overflow-hidden hover-lift">
                  <div className="relative group">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-4">
                        <Button size="sm" className="bg-white text-black hover:bg-white/90">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </Button>
                        <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-primary">{project.title}</h3>
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>
                    <p className="text-background mb-6 ">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-background">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "btn-primary" : "btn-ghost"}
              >
                {category}
              </Button>
            ))}
          </div>
          
          {/* All Projects Grid */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-center">
              All <span className="text-gradient-primary">Projects</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="card-glass-secondary overflow-hidden hover-lift">
                  <div className="relative group">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-white text-black hover:bg-white/90">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                          <Github className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-primary">{project.title}</h3>
                      <Badge variant="secondary" className="text-xs ">{project.category}</Badge>
                    </div>
                    <p className="text-sm mb-4 text-background">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs text-background">{tech}</Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs text-background">+{project.technologies.length - 3}</Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button className="btn-primary">
              Load More Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center text-white">
          <h2 className="text-4xl font-bold mb-6 text-primary">Have a Project in Mind?</h2>
          <p className="text-xl mb-8 text-background">
            Let's bring your ideas to life with our expertise and creativity
          </p>
          <Button variant="outline" className="btn-outline">
            Start Your Project
          </Button>
        </div>
      </section>
    </Layout>
  );
}