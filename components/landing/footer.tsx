"use client"

import { Facebook, Twitter, Linkedin, Youtube, Instagram } from "lucide-react"

const footerLinks = {
  Product: ["Recruiting", "HR Management", "Time Tracking", "Payroll", "Pricing"],
  Company: ["About Us", "Careers", "Press", "Partners", "Contact"],
  Resources: ["Blog", "Guides", "Webinars", "Case Studies", "Help Center"],
  Legal: ["Privacy Policy", "Terms of Service", "Security", "GDPR", "Cookies"],
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo and social */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-semibold text-white">talentio</span>
            </div>
            <p className="text-sm mb-6">The future-ready HR platform for modern businesses.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-teal-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-teal-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2026 Talentio Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-teal-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-teal-400 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
