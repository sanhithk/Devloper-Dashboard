import React from 'react';

export function Card({ children, className = '', ...props }) {
  return (
    <div className={`card-base p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        {subtitle && <p className="text-sm text-[var(--muted)]">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
