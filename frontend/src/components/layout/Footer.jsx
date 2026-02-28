import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Sun, Zap } from "lucide-react";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_solar-chandrapur/artifacts/mb1i0ot5_solar%20business.jpeg";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];

const serviceLinks = [
  { name: "Residential Solar", path: "/services#residential" },
  { name: "Commercial Solar", path: "/services#commercial" },
  { name: "Industrial Projects", path: "/services#industrial" },
  { name: "Government Tenders", path: "/government-tenders" },
  { name: "Maintenance & AMC", path: "/services#maintenance" },
];

const socialLinks = [
  { name: "Facebook", icon: Facebook, url: "https://www.facebook.com/pushpadeepsolar/" },
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/pushpadeepsolar/" },
  { name: "Twitter", icon: Twitter, url: "https://x.com/pushpadeepsolar" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/pushpadeepsolar/" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white" data-testid="footer">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6" data-testid="footer-logo">
              <img 
                src={LOGO_URL} 
                alt="Pushpadeep Global" 
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="font-heading font-bold text-base">Pushpadeep Global</p>
                <p className="text-sm text-slate-400">Trade & Services</p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Leading solar panel installation company in Maharashtra with 100+ successful projects. 
              Government approved contractor for residential, commercial, and industrial solar solutions.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                  data-testid={`footer-social-${social.name.toLowerCase()}`}
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <Sun className="h-5 w-5 text-secondary" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <Zap className="h-5 w-5 text-secondary" />
              Our Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                    data-testid={`footer-service-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="text-slate-400 text-sm">
                  <p className="font-medium text-white">Head Office</p>
                  <p>Chandrapur, Maharashtra, India</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="text-slate-400 text-sm">
                  <p className="font-medium text-white">Branch Offices</p>
                  <p>Nagpur & Pune, Maharashtra</p>
                </div>
              </li>
              <li>
                <a 
                  href="tel:8055549339" 
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone className="h-5 w-5 text-secondary" />
                  <span className="text-sm">+91 8055549339</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:gosolarwithpgts@gmail.com" 
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                  data-testid="footer-email"
                >
                  <Mail className="h-5 w-5 text-secondary" />
                  <span className="text-sm">gosolarwithpgts@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>&copy; {new Date().getFullYear()} Pushpadeep Global Trade and Services. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
              <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
