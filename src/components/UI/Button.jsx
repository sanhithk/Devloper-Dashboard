import React from 'react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = "inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--bg)] disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 shadow-sm shadow-blue-500/20",
    secondary: "bg-[var(--border)] hover:bg-[var(--border)]/80 text-[var(--text)] focus:ring-[var(--border)]",
    outline: "border border-[var(--border)] hover:bg-[var(--border)]/50 text-[var(--text)] focus:ring-[var(--border)]",
    ghost: "hover:bg-[var(--border)]/50 text-[var(--muted)] hover:text-[var(--text)] focus:ring-[var(--border)]",
    danger: "bg-red-500/10 text-red-500 hover:bg-red-500/20 focus:ring-red-500"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
