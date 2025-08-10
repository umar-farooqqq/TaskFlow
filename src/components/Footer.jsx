import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Github,
  Linkedin,
} from "lucide-react";

const Footer = ({ isVisible }) => {
  return (
    <footer
      id="footer"
      data-animate
      className={`bg-gray-900 text-white pt-16 px-4 transition-all duration-1000 delay-500 ${
        isVisible("footer")
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">TaskFlow</h3>
            <p className="text-gray-400 mb-6">
              The ultimate task management solution for individuals and teams.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <a href="https://github.com/umar-farooqqq" target="_blank">
                <Github className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/in/umar-farooq-uf2003"
                target="_blank"
                className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors"
              >
                <Linkedin />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3" />
                <span>hello@taskflow.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3" />
                <span>+92 123-4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3" />
                <span>Punjab, PK</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-400 mt-12 pt-4 pb-4 text-center text-gray-400 text-lg">
          <p>&copy; 2024 TaskFlow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
