import React from 'react';
import { useMenu } from '../../context/MenuContext';
import { menuData } from '../../data/menuData';

const MobileNav = () => {
  const { isMenuOpen, closeMenu } = useMenu();

  if (!isMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50" 
        onClick={closeMenu}
      />
      
      {/* Drawer */}
      <div className="absolute top-0 right-0 w-64 h-full bg-white shadow-xl p-6 flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <span className="font-bold text-xl">Menu</span>
        </div>
        
        <nav className="flex flex-col gap-4">
          {menuData.map((item) => (
            <a 
              key={item.id} 
              href={item.link}
              className="text-lg font-medium text-gray-800 hover:text-primary"
              onClick={closeMenu}
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MobileNav;
