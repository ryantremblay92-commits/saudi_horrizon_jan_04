import { MessageCircle, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { useNavigate } from "react-router-dom"
import { useToast } from "@/hooks/useToast"

export function Footer() {
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Newsletter Subscription",
      description: "Thank you for subscribing to our newsletter!",
    })
  }

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Spare Parts", path: "/products" },
    { name: "Machinery", path: "/machinery" },
    { name: "News", path: "/news" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ]

  const services = [
    "Spare Parts Supply",
    "Machinery Sales",
    "Technical Support",
    "Maintenance Services",
    "Equipment Rental",
    "After-sales Service",
  ]

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/saudihorizon", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/saudihorizon", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/saudihorizon", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/saudihorizon", label: "Instagram" },
  ]

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Saudi Horizon</h3>
            <p className="text-sm leading-relaxed">
              Leading B2B marketplace for construction machinery spare parts and equipment.
              Serving 5000+ customers across 50+ countries with genuine, certified products.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-sm hover:text-blue-400 transition-colors duration-200 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span className="text-sm">+971 50 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span className="text-sm">sales@machinehub.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">123 Business Street, Dubai, UAE</span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open('https://wa.me/971501234567', '_blank')}
              className="border-green-600 text-green-400 hover:bg-green-600 hover:text-white transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp Support
            </Button>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-8 pt-8 border-t border-slate-700">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold text-white mb-2">Stay Updated</h4>
            <p className="text-sm text-slate-400 mb-4">
              Subscribe to our newsletter for the latest products and industry news.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-400"
                required
              />
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 px-6"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">
              © 2024 Saudi Horizon. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <button
                onClick={() => navigate('/privacy')}
                className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => navigate('/terms')}
                className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              >
                Terms of Service
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
