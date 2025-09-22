import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import webLogo from "@/assets/logo.png";


export function Footer() {
  return (
    <footer className="bg-foreground border-t border-border/50">
      {/* Newsletter Section */}
      <div className=" bg-surface section-padding border-b border-border/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4 text-primary">
              Stay Updated with Latest Tech Trends
            </h3>
            <p className="text-lg text-foreground mb-8">
              Subscribe to our newsletter and get insights on the latest technology trends, 
              industry updates, and expert tips delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-surface-secondary border-border/50"
              />
              <Button className="btn-primary">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-6">
              <Link to="/" className="flex items-center space-x-0 md:space-x-2">
                <img src={webLogo} alt="Web Temple" className="h-8 w-auto" />
              </Link>
              <p className="text-surface">
                Leading digital transformation company delivering innovative solutions 
                in web development, mobile apps, and emerging technologies.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-surface rounded-lg hover:bg-primary hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 bg-surface rounded-lg hover:bg-primary hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 bg-surface rounded-lg hover:bg-primary hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 bg-surface rounded-lg hover:bg-primary hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg text-surface font-semibold mb-6">Services</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/services/mobile-app-development" className="text-surface hover:text-primary transition-colors">
                    Mobile App Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/web-development" className="text-surface hover:text-primary transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/eCommerce-development"className="text-surface hover:text-primary transition-colors">
                    eCommerce Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/blockchain-development" className="text-surface hover:text-primary transition-colors">
                    BlockChain Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/ui-ux-design" className="text-surface hover:text-primary transition-colors">
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link to="/services/ai-machine-learning" className="text-surface hover:text-primary transition-colors">
                    AI & Machine Learning
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg text-surface font-semibold mb-6">Hire Resources</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/resources/app" className="text-surface hover:text-primary transition-colors">
                    Hire App Developers
                  </Link>
                </li>
                <li>
                  <Link to="/resources/frontend" className="text-surface hover:text-primary transition-colors">
                    Hire Frontend Developers
                  </Link>
                </li>
                <li>
                  <Link to="/resources/backend" className="text-surface hover:text-primary transition-colors">
                    Hire Backend Developers
                  </Link>
                </li>
                <li>
                  <Link to="/resources/ecommerce" className="text-surface hover:text-primary transition-colors">
                    Hire eCommerce Developers
                  </Link>
                </li>
                <li>
                  <Link to="/resources/dedicated" className="text-surface hover:text-primary transition-colors">
                    Hire Dedicated Developers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg text-surface font-semibold mb-6">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="text-surface">
                      123 Tech Plaza, Silicon Valley<br />
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <p className="text-surface">+1 (555) 123-4567</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <p className="text-surface">hello@webtemple.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="py-6 border-t border-border/50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-surface">
              © 2024 WebTemple. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-surface hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-surface hover:text-primary transition-colors">
                Terms of Service
              </Link>
              {/* <Link to="/sitemap" className="text-surface hover:text-primary transition-colors">
                Sitemap
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}