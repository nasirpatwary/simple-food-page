import Link from "next/link";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Container from "./Container";
const Footer = () => {
  return (
    <footer className="bg-black h-screen text-gray-200 lg:h-96 mt-12">
        <Container className="footer grid-cols-1 py-14 md:grid-cols-4 gap-10">
          {/* Brand Section */}
          <aside className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary">
                <Leaf size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-primary">
                Organo
              </span>
            </div>
            <p className="max-w-xs opacity-80 leading-relaxed">
              Bringing the farm-fresh goodness to your doorstep. We specialize
              in 100% organic, pesticide-free vegetables and fruits.
            </p>
            <div className="flex gap-4">
              {/* Social Icons (Simplified) */}
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <FaFacebookF size={16} />
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <FaXTwitter size={16} />
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <FaLinkedinIn size={16} />
              </div>
            </div>
          </aside>

          {/* Navigation - Shop */}
          <nav>
            <h6 className="footer-title text-primary opacity-100 font-bold mb-4">
              Quick Shop
            </h6>
            <Link href="/shop" className="link link-hover mb-2">
              Organic Vegetables
            </Link>
            <Link href="/shop" className="link link-hover mb-2">
              Fresh Fruits
            </Link>
            <Link href="/shop" className="link link-hover mb-2">
              Dairy & Eggs
            </Link>
            <Link href="/shop" className="link link-hover mb-2">
              Dry Fruits
            </Link>
          </nav>

          {/* Navigation - Support */}
          <nav>
            <h6 className="footer-title text-primary opacity-100 font-bold mb-4">
              Customer Support
            </h6>
            <Link href="/about" className="link link-hover mb-2">
              Our Story
            </Link>
            <Link href="/contact" className="link link-hover mb-2">
              Contact Us
            </Link>
            <Link href="/shipping" className="link link-hover mb-2">
              Shipping Policy
            </Link>
            <Link href="/faq" className="link link-hover mb-2">
              FAQs
            </Link>
          </nav>

          {/* Contact Info */}
          <nav>
            <h6 className="footer-title text-primary opacity-100 font-bold mb-4">
              Contact Info
            </h6>
            <div className="flex items-start gap-3 mb-3">
              <MapPin size={18} className="text-primary mt-1" />
              <span className="text-sm">
                123 Organic Lane, <br />
                Green Valley, CA 90210
              </span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <Phone size={18} className="text-primary" />
              <span className="text-sm">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-primary" />
              <span className="text-sm">hello@organo.com</span>
            </div>
          </nav>
        </Container>

        {/* Bottom Bar */}
        <>
          <div className="container mx-auto px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
            <p>
              © {new Date().getFullYear()} Organo Organic Foods. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/terms" className="hover:text-primary">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-primary">
                Privacy
              </Link>
            </div>
          </div>
          </>
    </footer>
  );
};

export default Footer;
