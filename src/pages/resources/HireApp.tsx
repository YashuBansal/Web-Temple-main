import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ShoppingCart, CreditCard, Truck, BarChart } from "lucide-react";
import { useEffect } from "react";

export default function HireApp() {
  useEffect(() => {
    document.title = "Hire Resources | Web Temple";
  }, []);
  return (
    <Layout>
      <section className="hero-bg section-padding">
        <div className="container-custom text-center relative z-10">
          <h1 className="text-5xl lg:text-6xl font-bold mb-8">
            <span className="text-primary">Hire App </span>Developers
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Hire app developers team to create top-notch and user-friendly app
            development solutions for your project requirements.
          </p>
          <Button className="btn-primary">Hire Now</Button>
        </div>
      </section>
      <section className="section-padding bg-foreground ">
        <div className="container-custom flex  gap-8">
          <div className="text-left flex items-center">
            <h2 className="text-5xl font-bold mb-6 text-primary">
              Hire Mobile App Developers To Develop Native And Cross-platform
              Applications
            </h2>
          </div>
              <div  className="card-glass p-8 hover-lift bg-foreground">
                <p className="text-surface">Hire best app developers with advanced technological proficiency in both Native and Cross-platform mobile development technologies to obtain output of the highest caliber. Our skilled app developers comprehend your unique needs and provide creative solutions that incorporate cutting-edge tools and technology to guarantee that you adhere to industry standards. Hire app programmers with experience in web app technologies, mobile app technologies, and the newest trends in AI, AR/VR, IoT, blockchain & chatbot, React, & Flutter. <br/><br/>We are a top app development company specializing in best-in-class app development services by leveraging our team of app developers' expertise. Hire app developer who have the ability to build user-friendly and secure mobile app development solutions. When you provide us with your business requirements, our dedicated mobile app developers collaborate directly with you to create a solution specifically tailored to your needs and goals. Hire mobile app developers from Hyperlink InfoSystem as our top app developers are well-versed in providing efficient mobile applications. <br/><br/> Being a mobile app development company, we have expert app developers for hire who leverage their extensive knowledge and skill in developing exceptional app development solutions. Hire app developer on hourly or monthly basis to build cost-effective solutions that help to enhance your business. If you want to get customized services you can hire dedicated developers remotely who are skilled in providing custom and high-performance solutions using advanced tech-stacks.</p>
              </div>
          </div>
      </section>
    </Layout>
  );
}
