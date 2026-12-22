import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { totalQuantity } = useCart();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Cart', path: '/cart' },
    { name: 'About', path: '/philosophy' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-black text-white">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">

        {/* LOGO */}
        <div onClick={() => handleNavigate('/')} className="cursor-pointer">
          <span className="text-xl md:text-2xl font-black tracking-tight whitespace-nowrap">
            BAB<span className="text-cyan-400">STORE</span>
          </span>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-10 ml-auto">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavigate(link.path)}
              className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] transition-colors font-['Cormorant_Garamond',serif] ${location.pathname === link.path
                ? 'text-cyan-400 underline underline-offset-8'
                : 'hover:text-cyan-400'
                }`}
            >
              {link.name}
              {link.name === 'Cart' && totalQuantity > 0 && (
                <span className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-2 py-0.5 text-[10px] font-bold text-black">
                  {totalQuantity}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* HAMBURGER */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden hover:bg-gray-100/10 focus:outline-none focus:ring-2 focus:ring-blue-500 ml-auto"
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h10M4 18h6" />
          </svg>
        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <ul className="flex flex-col bg-white/20 backdrop-blur-md rounded-lg border border-white/10 p-4 gap-1">
            {navLinks.map((link) => (
              <li key={link.path}>
                <button
                  onClick={() => handleNavigate(link.path)}
                  className={`block w-full text-left py-2 px-3 text-[11px] uppercase tracking-[0.25em] rounded transition-colors font-['Cormorant_Garamond',serif] ${location.pathname === link.path
                    ? 'text-blue-400'
                    : 'text-white hover:text-blue-400'
                    }`}
                >
                  {link.name}
                  {link.name === 'Cart' && totalQuantity > 0 ? ` (${totalQuantity})` : ''}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;