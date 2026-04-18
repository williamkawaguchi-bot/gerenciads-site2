import React from 'react';
import { Link } from 'react-router-dom';

const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 text-sm md:text-[15px]';

const variants = {
  primary: 'bg-navy text-white hover:bg-blue px-6 py-3',
  secondary: 'border-2 border-navy text-navy hover:bg-navy hover:text-white px-6 py-[10px]',
  gold: 'bg-gold text-navy hover:brightness-95 px-6 py-3',
  ghost: 'text-navy hover:text-blue px-3 py-2',
};

export default function Button({ to, href, children, variant = 'primary', className = '', ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls} {...props}>{children}</a>;
  return <button className={cls} {...props}>{children}</button>;
}