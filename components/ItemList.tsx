'use client';

import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

interface Item {
  id: string;
  code: string;
  title: string;
  description?: string;
}

interface ItemListProps {
  items: Item[];
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onAddItem: () => void;
  onEditItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
}

export default function ItemList({
  items,
  selectedItemId,
  onSelectItem,
  onAddItem,
  onEditItem,
  onDeleteItem,
}: ItemListProps) {
  return (
    <div className="p-3 space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-secondary">Items</h3>
        <button
          onClick={onAddItem}
          className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
        >
          + Add Item
        </button>
      </div>

      {/* Item Cards */}
      {items.length === 0 ? (
        <div className="flex items-center justify-center py-8 text-center">
          <p className="text-sm text-text-tertiary">
            No items yet. Click &quot;Add Item&quot; to create one.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item.id)}
              className={`
                group relative p-3 rounded-lg border cursor-pointer transition-all
                ${
                  selectedItemId === item.id
                    ? 'bg-bg-tertiary border-primary dark:text-bg-primary border-l-4 text-black'
                    : 'bg-bg-primary border-border-primary hover:bg-bg-secondary hover:border-primary'
                }
              `}
            >
              {/* Item Code */}
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="text-xs text-text-tertiary font-mono">
                  {item.code}
                </span>
                {/* Edit/Delete Icons - Show on hover */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditItem(item.id);
                    }}
                    className="p-1 rounded hover:bg-bg-tertiary text-text-tertiary hover:text-text-primary"
                    aria-label="Edit item"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteItem(item.id);
                    }}
                    className="p-1 rounded hover:bg-red-50 text-error"
                    aria-label="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Item Title */}
              <h4 className="text-sm font-semibold text-text-primary mb-1">
                {item.title}
              </h4>

              {/* Item Description */}
              {item.description && (
                <p className="text-xs text-text-secondary line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
