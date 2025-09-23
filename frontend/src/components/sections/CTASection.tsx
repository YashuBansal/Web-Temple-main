import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Store, Bitcoin, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-foreground to-foreground relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="mx-auto text-center text-white">
          {/* Main CTA */}
          <div className="space-y-8 mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-background">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto text-background">
              Let's discuss your project and create something amazing together. 
              Our team is ready to bring your vision to life.
            </p>
          </div>

          {/* Contact Options */}
          <div className="grid md:grid-cols-4 gap-8">
            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Bitcoin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cryptocurrency MLM Software</h3>
              <p className="opacity-80 text-sm">
                Innovative block-chain technology that is revolutionizing the field of MLM
              </p>
              
            </div>

            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ecommerce MLM Software</h3>
              <p className="opacity-80 text-sm">
                Ecommerce MLM software used for MLM business works on the basis of product sales.
              </p>
              
            </div>

            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Store className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Direct Selling <br/> Software</h3>
              <p className="opacity-80 text-sm">
                The method of marketing and retailing products or services to buyers directly.
              </p>
            </div>

            <div className="card-glass p-8 hover-lift bg-surface backdrop-blur-xl border-white/20">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                {/* <span className="text-white font-bold text-2xl">💡</span> */}
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Features of MLM Software</h3>
              <p className="opacity-80 text-sm">
                Features are one of the deciding factor of choosing a MLM software.
              </p>
            </div>
          </div>
          
              <Button variant="ghost" className="btn-primary mt-8">
                Enquire Now<ArrowRight className="h-5 w-5" />
              </Button>
        </div>
      </div>
    </section>
  );
}