'use client';

import React from 'react';

interface BadgeProps {
  type: 'Annual' | 'Quarterly' | 'Monthly' | string;
  children: React.ReactNode;
}

export default function Badge({ type, children }: BadgeProps) {
  const getBadgeStyles = () => {
    switch (type.toLowerCase()) {
      case 'annual':
        return 'bg-emerald-100 text-emerald-800';
      case 'quarterly':
        return 'bg-blue-100 text-blue-800';
      case 'monthly':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getBadgeStyles()}`}
    >
      {children}
    </span>
  );
}
