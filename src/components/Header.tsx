import { useState } from "react";
import { Phone, Mail, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-green-700 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div className="flex items-center gap-4">
              <a href="tel:443-651-9379" className="flex items-center gap-2 hover:text-green-100">
                <Phone className="w-4 h-4" />
                <span>443-651-9379</span>
              </a>
              <a href="mailto:james@huntconstructionservicesllc.com" className="flex items-center gap-2 hover:text-green-100">
                <Mail className="w-4 h-4" />
                <span>james@huntconstructionservicesllc.com</span>
              </a>
            </div>
            <div className="text-sm">
              9401 D'Arcy Place, Upper Marlboro, MD 20774
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div>
            <h1 className="text-green-800 text-xl">Hunt Construction Services LLC</h1>
            <p className="text-gray-600 text-sm">Professional Construction Consulting</p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={() => scrollToSection("home")} className="text-gray-700 hover:text-green-700 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-green-700 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-green-700 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("experience")} className="text-gray-700 hover:text-green-700 transition-colors">
              Experience
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-gray-700 hover:text-green-700 transition-colors">
              Contact
            </button>
            <a href="mailto:james@huntconstructionservicesllc.com">
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Book Now
              </Button>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-green-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            <button onClick={() => scrollToSection("home")} className="block w-full text-left py-2 text-gray-700 hover:text-green-700 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left py-2 text-gray-700 hover:text-green-700 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("about")} className="block w-full text-left py-2 text-gray-700 hover:text-green-700 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("experience")} className="block w-full text-left py-2 text-gray-700 hover:text-green-700 transition-colors">
              Experience
            </button>
            <button onClick={() => scrollToSection("contact")} className="block w-full text-left py-2 text-gray-700 hover:text-green-700 transition-colors">
              Contact
            </button>
            <a href="mailto:james@huntconstructionservicesllc.com" className="block">
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white mt-2">
                Book Now
              </Button>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}