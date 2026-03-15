import React from 'react';
import { useMenu } from '../../context/MenuContext';
import { menuData } from '../../data/menuData';
import NavItem from './NavItem';
import MobileNav from './MobileNav';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
  const { isMenuOpen, toggleMenu } = useMenu();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full translate-x-1" />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tighter">logoiipsum</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2 h-full">
            {menuData.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-2">
              <FiSearch className="text-xl" />
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-2xl"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <MobileNav />
    </header>
  );
};

export default Header;
