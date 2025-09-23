import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Code, Smartphone, Palette } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import webLogo from "@/assets/logo.png";
import { Link } from "react-router-dom";
import { EnquiryDialog } from "../ui/enquiry-dialog";

export function HeroSection() {
  return (
    <section className="hero-bg section-padding min-h-[calc(100vh-5rem)] flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-primary">Digital</span>{" "}
                <span className="text-foreground">Innovation Starts Here</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Transform your business with cutting-edge technology solutions.
                We create exceptional digital experiences that drive growth and
                success.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-primary text-lg">
                <Link to="/portfolio" className="flex items-center">
                  Check Our Portfolio <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <EnquiryDialog
                trigger={
                  <Button
                    variant="outline"
                    className="btn-outline text-lg px-8 py-4"
                  >
                    Enquire Now
                    <Play className="ml-2 h-5 w-5" />
                  </Button>
                }
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-8 pt-6 border-t border-border/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient-primary">
                  500+
                </div>
                <div className="text-sm text-muted-foreground">
                  Projects Delivered
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient-primary">
                  50+
                </div>
                <div className="text-sm text-muted-foreground">
                  Expert Developers
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient-primary">
                  98%
                </div>
                <div className="text-sm text-muted-foreground">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>

          {/* Visual Elements */}
          {/* <div className="relative hidden md:block my-10 md:my-0">
            <div className=" card-glass-secondary p-20 hover-lift">
              <div className=" flex justify-center">
                <img src={webLogo} alt="Web Temple" className="h-14 w-auto" />
              </div>
            </div>

            <div className="absolute -top-8 -left-6 w-32 h-24 bg-surface card-glass p-4 animate-float">
              <div className="w-full h-full bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">Strategy</span>
              </div>
            </div>

            <div className="absolute -top-8 -right-6 w-40 h-24 bg-surface card-glass p-4 animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-full h-full bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Technology</span>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-6 w-44 h-24 bg-surface card-glass p-4 animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-full h-full bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">24/7 Support</span>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-6 w-32 h-24 bg-surface card-glass p-4 animate-float" style={{ animationDelay: '2s' }}>
              <div className="w-full h-full bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">Analysis</span>
              </div>
            </div>

          </div> */}
        </div>
      </div>
    </section>
  );
}
