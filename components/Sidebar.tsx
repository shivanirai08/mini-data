'use client';

import React from 'react';
import ItemList from './ItemList';
import Button from './Button';
import { Download } from 'lucide-react';

interface Item {
  id: string;
  code: string;
  title: string;
  description?: string;
}

interface SidebarProps {
  selectedGroup: string;
  onGroupChange: (group: string) => void;
  items: Item[];
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onAddItem: () => void;
  onEditItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onExport: () => void;
}

export default function Sidebar({
  selectedGroup,
  onGroupChange,
  items,
  selectedItemId,
  onSelectItem,
  onAddItem,
  onEditItem,
  onDeleteItem,
  onExport,
}: SidebarProps) {
  const groups = ['Marketing Campaigns', 'Sales Data', 'Operations'];

  return (
    <aside className="w-full md:w-72 bg-bg-primary flex flex-col h-full">
      {/* Groups Section */}
      <div className="p-3 py-4 border-b border-border-primary space-y-3">
        <div>
          <label
            htmlFor="group-select"
            className="block text-xs font-medium text-text-tertiary mb-2"
          >
            Groups
          </label>
          <select
            id="group-select"
            value={selectedGroup}
            onChange={(e) => onGroupChange(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {groups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>

        {/* Export Button - Visible on mobile only */}
        <div className="md:hidden">
          <Button variant="primary" size="md" onClick={onExport} className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Item List */}
      <div className="flex-1 overflow-y-auto">
        <ItemList
          items={items}
          selectedItemId={selectedItemId}
          onSelectItem={onSelectItem}
          onAddItem={onAddItem}
          onEditItem={onEditItem}
          onDeleteItem={onDeleteItem}
        />
      </div>
    </aside>
  );
}
