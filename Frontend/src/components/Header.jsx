import { Search, Heart, ShoppingCart, Menu, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-beige-50 shadow-sm">
      <div className="bg-accent-400 text-white py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <span className="mx-8 text-sm font-light">
            LIMITED STOCK AVAILABLE - SHOP NOW BEFORE IT'S GONE!
          </span>
          <span className="mx-8 text-sm font-light">
            FREE SHIPPING ON ORDERS OVER $50
          </span>
          <span className="mx-8 text-sm font-light">
            LIMITED STOCK AVAILABLE - SHOP NOW BEFORE IT'S GONE!
          </span>
          <span className="mx-8 text-sm font-light">
            FREE SHIPPING ON ORDERS OVER $50
          </span>
        </div>
      </div>

      <nav className="container mx-auto px-4 py-4 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-dark-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={24} />
            </button>

            <div className="text-2xl md:text-3xl font-cedarville text-dark-500">
                ArtNook
              </div>
          </div>

          {/* Centered nav for large screens */}
          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-8 text-sm font-medium">
            <a href="#clearance" className="hover:text-accent-400 transition-colors">
              Clearance
            </a>
            <a href="#bestsellers" className="hover:text-accent-400 transition-colors">
              Bestsellers
            </a>
            <div className="relative group">
              <button
                className="flex items-center gap-1 hover:text-accent-400 transition-colors"
                onClick={() => setIsShopOpen(!isShopOpen)}
              >
                Shop <ChevronDown size={16} />
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white shadow-lg rounded-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="grid grid-cols-2 gap-3">
                  <a href="#frames" className="hover:text-accent-400 py-2">Wall Frames</a>
                  <a href="#pillows" className="hover:text-accent-400 py-2">Pillows</a>
                  <a href="#tapestry" className="hover:text-accent-400 py-2">Tapestry</a>
                  <a href="#rugs" className="hover:text-accent-400 py-2">Rugs</a>
                  <a href="#posters" className="hover:text-accent-400 py-2">Posters</a>
                  <a href="#mugrugs" className="hover:text-accent-400 py-2">Mug Rugs</a>
                  <a href="#bedding" className="hover:text-accent-400 py-2">Bedding</a>
                  <a href="#throws" className="hover:text-accent-400 py-2">Throws</a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="hover:text-accent-400 transition-colors">
              <Search size={20} />
            </button>
            <button className="hover:text-accent-400 transition-colors">
              <Heart size={20} />
            </button>
            <button className="hover:text-accent-400 transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-accent-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-beige-300 pt-4">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a href="#clearance" className="hover:text-accent-rust transition-colors">
                Clearance
              </a>
              <a href="#bestsellers" className="hover:text-accent-rust transition-colors">
                Bestsellers
              </a>
              <div className="font-semibold mt-2 mb-1">Shop Categories</div>
              <a href="#frames" className="hover:text-accent-rust pl-4">Wall Frames</a>
              <a href="#pillows" className="hover:text-accent-rust pl-4">Pillows</a>
              <a href="#tapestry" className="hover:text-accent-rust pl-4">Tapestry</a>
              <a href="#rugs" className="hover:text-accent-rust pl-4">Rugs</a>
              <a href="#posters" className="hover:text-accent-rust pl-4">Posters</a>
              <a href="#mugrugs" className="hover:text-accent-rust pl-4">Mug Rugs</a>
              <a href="#bedding" className="hover:text-accent-rust pl-4">Bedding</a>
              <a href="#throws" className="hover:text-accent-rust pl-4">Throws</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
