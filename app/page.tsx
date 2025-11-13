'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import EntriesTable from '@/components/EntriesTable';

// Mock data for demonstration
const mockItems = [
  {
    id: '1',
    code: 'ITM001',
    title: 'Q1 Ad Spend',
    description: 'Total spend across all platforms',
  },
  {
    id: '2',
    code: 'ITM002',
    title: 'Social Media Engagement',
    description: 'Likes, shares, and comments',
  },
  {
    id: '3',
    code: 'ITM003',
    title: 'Website Traffic',
    description: 'Unique visitors and page views',
  },
];

const mockEntries = [
  {
    id: '1',
    period: '2024',
    type: 'Annual',
    value: '125000',
    notes: 'Total visitors for 2024',
  },
  {
    id: '2',
    period: '2024-Q1',
    type: 'Quarterly',
    value: '30000',
    notes: 'First quarter data',
  },
  {
    id: '3',
    period: '2024-Q2',
    type: 'Quarterly',
    value: '35000',
    notes: 'Second quarter data',
  },
  {
    id: '4',
    period: '2023',
    type: 'Annual',
    value: '110000',
    notes: 'Previous year data',
  },
];

export default function Home() {
  const [selectedGroup, setSelectedGroup] = useState('Marketing Campaigns');
  const [selectedItemId, setSelectedItemId] = useState<string | null>('3');
  const [items] = useState(mockItems);
  const [entries] = useState(mockEntries);

  const selectedItem = items.find((item) => item.id === selectedItemId) || null;

  const handleGroupChange = (group: string) => {
    setSelectedGroup(group);
    console.log('Group changed to:', group);
  };

  const handleExport = () => {
    console.log('Export clicked');
  };

  const handleAddItem = () => {
    console.log('Add item clicked');
  };

  const handleEditItem = (id: string) => {
    console.log('Edit item:', id);
  };

  const handleDeleteItem = (id: string) => {
    console.log('Delete item:', id);
  };

  const handleAddEntry = () => {
    console.log('Add entry clicked');
  };

  const handleEditEntry = (id: string) => {
    console.log('Edit entry:', id);
  };

  const handleDeleteEntry = (id: string) => {
    console.log('Delete entry:', id);
  };

  return (
    <div className="flex h-screen flex-col md:h-screen">
      {/* Header - Always visible */}
      <Header />

      {/* Main Content Area - Responsive Layout */}
      <main className="flex flex-1 flex-col md:flex-row md:overflow-hidden">
        {/* Sidebar - Full width on mobile, fixed width on desktop */}
        <div className="w-full md:w-72 md:overflow-y-auto md:overflow-hidden border-b md:border-b-0 md:border-r border-border-primary">
          <Sidebar
            selectedGroup={selectedGroup}
            onGroupChange={handleGroupChange}
            items={items}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onAddItem={handleAddItem}
            onEditItem={handleEditItem}
            onDeleteItem={handleDeleteItem}
            onExport={handleExport}
          />
        </div>

        {/* Entries Table - Full width on mobile, flexible on desktop */}
        <div className="flex-1 md:overflow-hidden">
          <EntriesTable
            groupName={selectedGroup}
            item={selectedItem}
            entries={entries}
            onAddEntry={handleAddEntry}
            onEditEntry={handleEditEntry}
            onDeleteEntry={handleDeleteEntry}
            onExport={handleExport}
          />
        </div>
      </main>
    </div>
  );
}
