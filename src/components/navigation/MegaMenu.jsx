import React from 'react';
import { megaMenuData } from '../../data/menuData';

const MegaMenu = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white shadow-xl border-t-4 border-primary p-8 grid grid-cols-4 gap-8 z-50">
      {/* Three Columns of Links */}
      {Object.values(megaMenuData).map((col, idx) => (
        <div key={idx}>
          <h3 className="font-bold text-lg mb-4 text-gray-900">{col.title}</h3>
          <ul className="space-y-2">
            {col.links.map((link, lIdx) => (
              <li key={lIdx} className="text-gray-600 hover:text-primary cursor-pointer transition-colors">
                {link}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* Image / Featured Column */}
      <div className="bg-gray-100 rounded-lg overflow-hidden h-48 flex items-center justify-center">
        <div className="text-center p-4">
          <div className="w-full h-full bg-blue-200 mb-2 rounded" />
          <p className="text-sm font-medium text-gray-500">Featured Content</p>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
