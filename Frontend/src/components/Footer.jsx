import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-500 text-beige-50">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8 items-start">
          <div>
            <h3 className="text-4xl font-cedarville mb-4 text-beige-50">ArtNook</h3>
            <p className="text-sm text-beige-100 leading-relaxed max-w-sm">
              Transform your space with our curated collection of home decor and accessories.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-beige-50">Shop</h4>
            <ul className="space-y-3 text-sm text-beige-100">
              <li><a href="#clearance" className="hover:text-accent-400 transition-colors">Clearance</a></li>
              <li><a href="#bestsellers" className="hover:text-accent-400 transition-colors">Bestsellers</a></li>
              <li><a href="#new" className="hover:text-accent-400 transition-colors">New Arrivals</a></li>
              <li><a href="#categories" className="hover:text-accent-400 transition-colors">All Categories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-beige-50">Customer Care</h4>
            <ul className="space-y-3 text-sm text-beige-100">
              <li><a href="#contact" className="hover:text-accent-400 transition-colors">Contact Us</a></li>
              <li><a href="#shipping" className="hover:text-accent-400 transition-colors">Shipping Info</a></li>
              <li><a href="#returns" className="hover:text-accent-400 transition-colors">Returns</a></li>
              <li><a href="#faq" className="hover:text-accent-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-beige-50">Stay Connected</h4>
            <p className="text-sm text-beige-100 mb-4">Subscribe to our newsletter for exclusive offers</p>
            <div className="flex items-center gap-3 mb-4">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-full bg-beige-50 text-dark-200 placeholder-dark-300 text-sm focus:outline-none"
              />
              <button className="w-12 h-12 bg-accent-400 text-white rounded-md hover:bg-accent-500 transition-colors flex items-center justify-center shadow">
                <Mail size={18} />
              </button>
            </div>
            <div className="flex gap-4">
              <a href="#facebook" className="text-beige-100 hover:text-accent-400 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#instagram" className="text-beige-100 hover:text-accent-400 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#twitter" className="text-beige-100 hover:text-accent-400 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-beige-100/20 pt-8 text-center text-sm text-beige-100">
          <p>&copy; 2024 ArtNook. All rights reserved. Crafted with care for your home.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
