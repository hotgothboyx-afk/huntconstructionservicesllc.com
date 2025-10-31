import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white mb-4">Hunt Construction Services LLC</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional construction consulting and management services with over 25 years
              of experience in disaster recovery and infrastructure projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-gray-400 hover:text-green-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-green-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#experience" className="text-gray-400 hover:text-green-400 transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-green-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  9401 D'Arcy Place<br />Upper Marlboro, MD 20774
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                <a href="tel:443-651-9379" className="text-gray-400 hover:text-green-400 transition-colors">
                  443-651-9379
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-400 flex-shrink-0" />
                <a href="mailto:james@huntconstructionservicesllc.com" className="text-gray-400 hover:text-green-400 transition-colors">
                  james@huntconstructionservicesllc.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Hunt Construction Services LLC. All rights reserved.
            </p>
            <p className="text-gray-500">Powered by GoDaddy</p>
          </div>
        </div>
      </div>
    </footer>
  );
}