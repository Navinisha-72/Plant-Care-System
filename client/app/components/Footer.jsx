'use client';

import { Mail, Github, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <div className="text-sm text-gray-600">
            © {new Date().getFullYear()} PlantCare. All rights reserved.
          </div>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href="mailto:navinisha72@gmail.com"
              className="text-gray-600 hover:text-emerald-600 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://github.com"
              className="text-gray-600 hover:text-emerald-600 transition-colors"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              className="text-gray-600 hover:text-emerald-600 transition-colors"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
