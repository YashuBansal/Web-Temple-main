import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Calendar } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-foreground to-foreground relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main CTA */}
          <div className="space-y-8 mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-background">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto text-background">
              Let's discuss your project and create something amazing together. 
              Our team is ready to bring your vision to life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button className="btn-primary text-lg px-8 py-4 font-semibold">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="border-white btn-outline text-lg px-8 py-4 font-semibold">
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Consultation
              </Button>
            </div>
          </div>

          {/* Contact Options */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
              <p className="opacity-80 mb-4">
                Get instant answers to your questions from our expert team.
              </p>
              <Button variant="ghost" className="text-white hover:bg-white/20 w-full">
                Start Chat
              </Button>
            </div>

            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Consultation</h3>
              <p className="opacity-80 mb-4">
                Book a 30-minute strategy session to discuss your project.
              </p>
              <Button variant="ghost" className="text-white hover:bg-white/20 w-full">
                Book Now
              </Button>
            </div>

            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Project Proposal</h3>
              <p className="opacity-80 mb-4">
                Get a detailed proposal tailored to your specific needs.
              </p>
              <Button variant="ghost" className="text-white hover:bg-white/20 w-full">
                Get Proposal
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}