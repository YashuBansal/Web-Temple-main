import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function HireBackend() {
  useEffect(() => {
        document.title = "Hire Resources | Web Temple";
      }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            <span className="text-gradient-primary">Hire Backend Developers</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Digital health solutions that improve patient care and streamline operations.
          </p>
          <Button className="btn-primary">Get Started</Button>
        </div>
      </section>
    </Layout>
  );
}