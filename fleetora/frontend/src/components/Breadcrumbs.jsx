import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#A7ADB7]">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D5A64A]"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#A7ADB7]/60" />
            {isLast || !item.to ? (
              <span className="font-medium text-[#D5A64A]" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="transition-colors hover:text-[#D5A64A]">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
