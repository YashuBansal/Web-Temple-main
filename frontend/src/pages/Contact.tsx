import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from "lucide-react";
import { useEffect } from "react";

const offices = [
  {
    city: "Sirsa",
    address: "123 Tech Plaza, Silicon Valley, CA 94102",
    phone: "+1 (555) 123-4567",
    email: "sf@hyperlinkinfosystem.com",
    hours: "Mon - Fri: 9:00 AM - 6:00 PM IST"
  },
  {
    city: "Jaipur",
    address: "456 Broadway, Manhattan, NY 10013",
    phone: "+1 (555) 234-5678",
    email: "ny@hyperlinkinfosystem.com",
    hours: "Mon - Fri: 9:00 AM - 6:00 PM IST"
  },
];

const contactMethods = [
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Get instant answers from our team",
    action: "Start Chat",
    color: "from-primary to-purple-600"
  },
  {
    icon: Calendar,
    title: "Schedule Meeting",
    description: "Book a consultation with our experts",
    action: "Book Now",
    color: "from-secondary to-cyan-400"
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak directly with our team",
    action: "Call Now",
    color: "from-accent to-pink-500"
  }
];

export default function Contact() {
  useEffect(() => {
      document.title = "Contact Us | Web Temple";
    }, []);
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-bg section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-8">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to start your next project? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div key={method.title} className="card-glass p-8 text-center hover-lift">
                  <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{method.title}</h3>
                  <p className="text-muted-foreground mb-6">{method.description}</p>
                  <Button className="btn-primary w-full">
                    {method.action}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">
                Send us a <span className="text-primary">Message</span>
              </h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <Input placeholder="John" className="bg-background border-border/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <Input placeholder="Doe" className="bg-background border-border/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="john@example.com" className="bg-background border-border/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <Input type="tel" placeholder="+1 (555) 123-4567" className="bg-background border-border/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <Input placeholder="Your Company" className="bg-background border-border/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type</label>
                  <select className="w-full px-3 py-2 bg-background border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Select a service</option>
                    <option>Web Development</option>
                    <option>Mobile App Development</option>
                    <option>UI/UX Design</option>
                    <option>Digital Marketing</option>
                    <option>Cloud Solutions</option>
                    <option>AI & Machine Learning</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <select className="w-full px-3 py-2 bg-background border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Select budget range</option>
                    <option>$5,000 - $10,000</option>
                    <option>$10,000 - $25,000</option>
                    <option>$25,000 - $50,000</option>
                    <option>$50,000 - $100,000</option>
                    <option>$100,000+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell us about your project..." 
                    rows={6}
                    className="bg-background border-border/50"
                  />
                </div>
                <Button className="btn-primary w-full text-lg py-4">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8">
                Our <span className="text-primary">Offices</span>
              </h2>
              <div className="space-y-8">
                {offices.map((office, index) => (
                  <div key={office.city} className="card-glass bg-background p-8">
                    <h3 className="text-xl font-semibold mb-6 text-gradient-secondary">
                      {office.city}
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-primary mt-1" />
                        <p className="text-muted-foreground">{office.address}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <a href={`tel:${office.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <a href={`mailto:${office.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                          {office.email}
                        </a>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-primary" />
                        <p className="text-muted-foreground">{office.hours}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="text-center space-y-10">
            <h2 className="text-4xl font-bold mb-6 text-primary">
              Frequently Asked <span className="text-gradient-primary">Questions</span>
            </h2>
          

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on complexity and scope. Simple websites take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation."
              },
              {
                question: "Do you work with startups and small businesses?",
                answer: "Absolutely! We work with businesses of all sizes, from startups to enterprise organizations. We offer flexible solutions tailored to your budget and requirements."
              },
              {
                question: "What technologies do you specialize in?",
                answer: "We specialize in modern technologies including React, Node.js, React Native, Flutter, AWS, and emerging technologies like AI/ML. Our team stays updated with the latest industry trends."
              },
              {
                question: "Do you provide ongoing support and maintenance?",
                answer: "Yes, we offer comprehensive support and maintenance packages to ensure your application remains secure, updated, and performing optimally."
              }
            ].map((faq, index) => (
              <div key={index} className="card-glass p-8">
                <h3 className="text-xl font-semibold mb-4">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="container-custom text-center text-white pt-2">
            <h2 className="text-4xl font-bold mb-4 text-primary">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 text-background">
            Let's schedule a free consultation to discuss your ideas
          </p>
            <Button variant="outline" className="btn-outline">Schedule Free Consultation</Button>
          </div>
        </div>
        </div>
      </section>
    </Layout>
  );
}