import React from 'react';

export default function Logo({ className = '', variant = 'dark' }) {
  const navy = variant === 'light' ? '#FFFFFF' : '#1B3A6B';
  const gold = '#F4C430';
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="GerenciAds Digital Marketing">
      {/* Gear + arrow icon */}
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16 3l2 3.2 3.7-.6.6 3.7L25.5 11l-1.4 3.5 2.5 2.8-2.5 2.8 1.4 3.5-3.2 1.7-.6 3.7-3.7-.6L16 31l-2-3.2-3.7.6-.6-3.7L6.5 23l1.4-3.5L5.4 16.7l2.5-2.8L6.5 10.4l3.2-1.7.6-3.7L14 5.6 16 3z"
          fill={navy}
        />
        <circle cx="16" cy="16" r="5.2" fill="#FFFFFF" />
        <path d="M12.5 16.8l2.2 2.2 4.8-5.6" stroke={gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
      <span className="font-heading font-extrabold text-xl tracking-tight leading-none">
        <span style={{ color: navy }}>Gerenci</span>
        <span style={{ color: gold }}>Ads</span>
      </span>
    </div>
  );
}