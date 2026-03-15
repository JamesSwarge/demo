import React from 'react'

import MegaMenu from './MegaMenu';

const NavItem = ({ title, hasMegaMenu }) => {
  const [showMega, setShowMega] = React.useState(false);

  return (
    <div 
      className="relative px-4 h-full flex items-center cursor-pointer"
      onMouseEnter={() => hasMegaMenu && setShowMega(true)}
      onMouseLeave={() => setShowMega(false)}
    >
      <span className="text-gray-700 hover:text-primary transition-colors font-medium">
        {title}
      </span>
      {hasMegaMenu && <MegaMenu isOpen={showMega} />}
    </div>
  )
}

export default NavItem
