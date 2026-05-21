import React from 'react';

export function Skeleton({ className = '', ...props }) {
  return (
    <div 
      className={`animate-pulse bg-[var(--border)] rounded-md ${className}`} 
      {...props} 
    />
  );
}
