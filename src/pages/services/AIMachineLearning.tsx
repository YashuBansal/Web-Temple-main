import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Bot, Brain, BarChart, Cpu } from "lucide-react";
import { useEffect } from "react";

export default function AIMachineLearning() {
  useEffect(() => {
      document.title = "Services | Web Temple";
    }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom text-center relative z-10 space-y-12">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold">
              <span className="text-primary">AI & Machine</span> Learning
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform your business with intelligent automation and
              data-driven insights using cutting-edge AI and machine learning
              technologies.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Bot className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Chatbots</span>
            </div>
            <div className="text-center">
              <Brain className="h-12 w-12 text-secondary mx-auto mb-2" />
              <span className="text-sm">Neural Networks</span>
            </div>
            <div className="text-center">
              <BarChart className="h-12 w-12 text-accent mx-auto mb-2" />
              <span className="text-sm">Predictive Analytics</span>
            </div>
            <div className="text-center">
              <Cpu className="h-12 w-12 text-primary mx-auto mb-2" />
              <span className="text-sm">Automation</span>
            </div>
          </div>
          <Button variant="outline" className="btn-outline">
            Get Started
          </Button>
        </div>
      </section>

      <section className="section-padding bg-foreground">
        <div className="container-custom space-y-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Custom AI Models",
                description:
                  "Tailored AI solutions for your specific business needs",
              },
              {
                title: "Machine Learning Analytics",
                description:
                  "Extract insights from your data with ML algorithms",
              },
              {
                title: "Natural Language Processing",
                description: "Text analysis and language understanding systems",
              },
              {
                title: "Computer Vision",
                description:
                  "Image and video analysis for automated decision making",
              },
              {
                title: "Chatbots & Virtual Assistants",
                description: "Intelligent conversational interfaces",
              },
              {
                title: "Process Automation",
                description:
                  "Automate repetitive tasks with AI-powered solutions",
              },
            ].map((service) => (
              <div key={service.title} className="card-glass p-8 hover-lift">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="container-custom text-center pt-2">
          <h2 className="text-4xl font-bold text-primary mb-4">Ready to Embrace AI?</h2>
          <Button variant="outline" className="btn-outline">Contact Us</Button>
        </div>
        </div>
      </section>
    </Layout>
  );
}
