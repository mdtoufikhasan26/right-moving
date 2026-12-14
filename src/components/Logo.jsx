import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', variant = 'light' }) {
  const isDarkBg = variant === 'dark';
  return (
    <Link to="/" className={`inline-flex flex-col select-none group ${className}`}>
      <div className="flex items-baseline leading-none tracking-tight">
        <span
          className={`text-2xl sm:text-[28px] font-extrabold transition-colors ${
            isDarkBg ? 'text-white group-hover:text-gray-200' : 'text-[#3A3A3A] group-hover:text-brand-navy'
          }`}
        >
          Right
        </span>
        <span className="text-2xl sm:text-[28px] font-extrabold text-brand-orange">
          Moving
        </span>
      </div>
      <span
        className={`text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase mt-0.5 ${
          isDarkBg ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        International Removals &amp; Transport
      </span>
    </Link>
  );
}
