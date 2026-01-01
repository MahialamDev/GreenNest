import React from 'react';
import { NavLink } from 'react-router';

const MyLink = ({children, className, to}) => {
    return (
      <NavLink to={to} className={({ isActive }) => isActive ? 'text-[#22C55E] ' : `${className}`}>{children}</NavLink>
    );
}; 

export default MyLink;