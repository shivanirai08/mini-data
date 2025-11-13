'use client';

import React from 'react';
import ItemList from './ItemList';
import Button from './Button';
import { Download, Pencil, Trash2 } from 'lucide-react';
import { Group, Item } from '@/types/models';

interface SidebarProps {
  groups: Group[];
  selectedGroup: string;
  selectedGroupId: string | null;
  onGroupChange: (group: string) => void;
  onAddGroup: () => void;
  onEditGroup: (id: string) => void;
  onDeleteGroup: (id: string) => void;
  items: Item[];
  totalItemsInGroup: number;
  totalEntriesInGroup: number;
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onAddItem: () => void;
  onEditItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onExport: () => void;
}

export default function Sidebar({
  groups,
  selectedGroup,
  selectedGroupId,
  onGroupChange,
  onAddGroup,
  onEditGroup,
  onDeleteGroup,
  items,
  totalItemsInGroup,
  totalEntriesInGroup,
  selectedItemId,
  onSelectItem,
  onAddItem,
  onEditItem,
  onDeleteItem,
  onExport,
}: SidebarProps) {
  const handleGroupChange = (value: string) => {
    if (value === '__add_new__') {
      onAddGroup();
      return;
    }
    onGroupChange(value);
  };

  return (
    <aside className="w-full md:w-72 bg-bg-primary flex flex-col h-full">
      {/* Groups Section */}
      <div className="p-3 py-4 border-b border-border-primary space-y-3">
        <div>
          {/* Label with Summary Badges */}
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="group-select"
              className="text-xs font-medium text-text-tertiary"
            >
              Groups
            </label>
            <div className="flex items-center gap-2">
              {/* Summary Badges */}
              <div className="flex items-center gap-1">
                <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                  {totalItemsInGroup} {totalItemsInGroup === 1 ? 'Item' : 'Items'}
                </span>
                <span className="px-2 py-0.5 text-xs font-medium bg-purple-100 text-purple-700 rounded-full">
                  {totalEntriesInGroup} {totalEntriesInGroup === 1 ? 'Entry' : 'Entries'}
                </span>
              </div>
            </div>
          </div>

          {/* Group Selector */}
          <select
            id="group-select"
            value={selectedGroup}
            onChange={(e) => handleGroupChange(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {groups.map((group) => (
              <option key={group.id} value={group.name}>
                {group.name}
              </option>
            ))}
            <option value="__add_new__" className="text-primary font-medium">
              + Add New Group
            </option>
          </select>

          {/* Edit/Delete Buttons for Current Group */}
          {selectedGroupId && (
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => onEditGroup(selectedGroupId)}
                className="flex items-center gap-1 px-2 py-1 text-xs text-text-secondary hover:text-text-primary hover:bg-bg-secondary rounded transition-colors"
              >
                <Pencil className="w-3 h-3" />
                Edit Group
              </button>
              <button
                onClick={() => onDeleteGroup(selectedGroupId)}
                className="flex items-center gap-1 px-2 py-1 text-xs text-error hover:bg-red-50 rounded transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                Delete
              </button>
            </div>
          )}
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
