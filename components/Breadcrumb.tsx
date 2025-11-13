'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  items: string[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-text-secondary">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRight className="w-4 h-4 text-text-tertiary" />
          )}
          <span
            className={
              index === items.length - 1
                ? 'font-medium text-text-primary'
                : 'hover:text-text-primary cursor-pointer'
            }
          >
            {item}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}
