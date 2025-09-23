import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import webLogo from "@/assets/logo.png";
import { motion, AnimatePresence } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const services = [
  { name: "Mobile App Development", href: "/services/mobile-app-development" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "eCommerce Development", href: "/services/eCommerce-development" },
  { name: "Blockchain Development", href: "/services/blockchain-development" },
  { name: "UI/UX Design", href: "/services/ui-ux-design" },
  { name: "AI & ML", href: "/services/ai-machine-learning" },
];

const blockchain = [
  { name: "Smart Contracts", href: "/blockchain/smart-contracts" },
  { name: "Exchange", href: "/blockchain/exchange" },
  { name: "ICO", href: "/blockchain/ico" },
  { name: "Coin", href: "/blockchain/coin" },
  { name: "Token", href: "/blockchain/token" },
  { name: "Marketing", href: "/blockchain/marketing" },
  { name: "NFT", href: "/blockchain/nft" },
  { name: "DEFI", href: "/blockchain/defi" },
  { name: "DAPPS", href: "/blockchain/dapps" },
];

const mlmplans = [
  { name: "Binary Plans", href: "/mlmplans/binaryPlans" },
  { name: "Matrix Plans", href: "/mlmplans/matrixPlans" },
  { name: "Unilevel Plan", href: "/mlmplans/unilevelPlan" },
  { name: "Single Leg Plans", href: "/mlmplans/singleLegPlans" },
  { name: "Generation Plans", href: "/mlmplans/generationPlans" },
  { name: "Helping Plans", href: "/mlmplans/helpingPlans" },
  { name: "Investment Plans", href: "/mlmplans/investmentPlans" },
];

const resources = [
  { name: "Hire App Developers", href: "/resources/app" },
  { name: "Hire Frontend Developers", href: "/resources/frontend" },
  { name: "Hire Backend Developers", href: "/resources/backend" },
  { name: "Hire eCommerce Developers", href: "/resources/ecommerce" },
  { name: "Hire Dedicated Developers", href: "/resources/dedicated" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 h-20 pt-1 w-full z-50 bg-foreground backdrop-blur-xl border-b border-border/50 px-5">
      <nav className="container-custom flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={webLogo} alt="Web Temple" className="h-8 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-4">
          <NavigationMenu>
            <NavigationMenuList className="space-x-4">
              <NavigationMenuItem>
                <Link
                  to="/"
                  className={`font-medium transition-colors hover:text-primary ${
                    isActive("/") ? "text-primary" : "text-surface"
                  }`}
                >
                  Home
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/about"
                  className={`font-medium transition-colors hover:text-primary ${
                    isActive("/about") ? "text-primary" : "text-surface"
                  }`}
                >
                  About Us
                </Link>
              </NavigationMenuItem>

              {/* Blockchain dropdown */}
              <NavigationMenuItem className="relative">
                <NavigationMenuTrigger className="text-foreground hover:text-primary focus:bg-surface">
                  Blockchain
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[500px] p-2 grid grid-cols-2 gap-3">
                  {blockchain.map((b) => (
                    <NavigationMenuLink key={b.name} asChild>
                      <Link
                        to={b.href}
                        className="block select-none rounded-lg p-3 text-sm font-medium leading-none hover:bg-foreground hover:text-primary"
                      >
                        {b.name}
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* MLM Plans dropdown */}
              <NavigationMenuItem className="relative">
                <NavigationMenuTrigger className="text-foreground hover:text-primary focus:bg-surface">
                  MLM Plans
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[500px] p-2 grid grid-cols-2 gap-3">
                  {mlmplans.map((mlmplans) => (
                    <NavigationMenuLink key={mlmplans.name} asChild>
                      <Link
                        to={mlmplans.href}
                        className="block select-none rounded-lg p-3 text-sm font-medium leading-none hover:bg-foreground hover:text-primary"
                      >
                        {mlmplans.name}
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Services dropdown */}
              <NavigationMenuItem className="relative">
                <NavigationMenuTrigger className="text-foreground hover:text-primary focus:bg-surface">
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[600px] p-2 grid grid-cols-2 gap-3">
                  {services.map((service) => (
                    <NavigationMenuLink key={service.name} asChild>
                      <Link
                        to={service.href}
                        className="block select-none rounded-lg p-3 text-sm font-medium leading-none hover:bg-foreground hover:text-primary"
                      >
                        {service.name}
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Resources dropdown */}
              <NavigationMenuItem className="relative">
                <NavigationMenuTrigger className="text-foreground hover:text-primary focus:bg-surface">
                  Hire Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[600px] p-2 grid grid-cols-2 gap-3">
                  {resources.map((r) => (
                    <NavigationMenuLink key={r.name} asChild>
                      <Link
                        to={r.href}
                        className="block select-none rounded-lg p-3 text-sm font-medium leading-none hover:bg-foreground hover:text-primary"
                      >
                        {r.name}
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/contact"
                  className={`font-medium transition-colors hover:text-primary ${
                    isActive("/contact") ? "text-primary" : "text-surface"
                  }`}
                >
                  Contact Us
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Button className="bg-primary hover:bg-surface">
            <Link to="/loginpage">Client Area</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-surface"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-surface px-5 backdrop-blur-xl border-b border-border/50">
          <div className="container-custom py-3 space-y-1">
            <Link
              to="/"
              className="block py-2 text-lg font-medium text-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block py-2 text-lg font-medium text-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>

            {/* Services collapse */}
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center py-2 text-lg font-medium text-foreground"
              >
                Services
                <ChevronDown
                  className={`ml-1 h-4 w-4 transform transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {servicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pl-4 space-y-2"
                  >
                    {services.map((s) => (
                      <Link
                        key={s.name}
                        to={s.href}
                        className="block py-1 text-muted-foreground hover:text-primary"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setServicesOpen(false);
                        }}
                      >
                        {s.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resources collapse */}
            <div>
              <button
                onClick={() => setResourcesOpen(!resourcesOpen)}
                className="flex items-center py-2 text-lg font-medium text-foreground"
              >
                Hire Resources
                <ChevronDown
                  className={`ml-1 h-4 w-4 transform transition-transform ${
                    resourcesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {resourcesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pl-4 space-y-2"
                  >
                    {resources.map((r) => (
                      <Link
                        key={r.name}
                        to={r.href}
                        className="block py-1 text-muted-foreground hover:text-primary"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setResourcesOpen(false);
                        }}
                      >
                        {r.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/contact"
              className="block py-2 text-lg font-medium text-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>

            <Button className="bg-primary hover:bg-foreground hover:text-primary w-full mt-4">
              <Link to="/loginpage">Client Area</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
