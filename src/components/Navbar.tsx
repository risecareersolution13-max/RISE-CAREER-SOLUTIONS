import Link from 'next/link';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              <span className="text-brand-gold">RISE</span>
              <span className="text-brand-teal">.</span>
            </div>
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-brand-black hover:text-brand-gold transition">
              Home
            </Link>
            <Link href="/about" className="text-brand-black hover:text-brand-gold transition">
              About
            </Link>
            <Link href="/services" className="text-brand-black hover:text-brand-gold transition">
              Services
            </Link>
            <Link href="/why-us" className="text-brand-black hover:text-brand-gold transition">
              Why Us
            </Link>
            <Link href="/contact" className="btn-primary">
              Contact
            </Link>
          </div>

          <button className="md:hidden" onClick={toggleMenu}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 hover:bg-brand-cream rounded">
              Home
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-brand-cream rounded">
              About
            </Link>
            <Link href="/services" className="block px-4 py-2 hover:bg-brand-cream rounded">
              Services
            </Link>
            <Link href="/why-us" className="block px-4 py-2 hover:bg-brand-cream rounded">
              Why Us
            </Link>
            <Link href="/contact" className="block px-4 py-2 btn-primary text-center">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;