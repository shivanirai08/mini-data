'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import EntriesTable from '@/components/EntriesTable';
import GroupModal from '@/components/modals/GroupModal';
import ItemModal from '@/components/modals/ItemModal';
import EntryModal from '@/components/modals/EntryModal';
import ExportModal from '@/components/modals/ExportModal';
import DeleteConfirmModal from '@/components/modals/DeleteConfirmModal';
import { Group, Item, Entry, AppData, EntryType } from '@/types/models';
import { loadData, saveData } from '@/lib/storage';
import { exportToCSV, exportToJSON, exportGroupToCSV, exportGroupToJSON } from '@/lib/export';

export default function Home() {
  // Application state
  const [appData, setAppData] = useState<AppData>({
    groups: [],
    items: [],
    entries: [],
  });
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Modal state
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'group' | 'item' | 'entry';
    id: string;
    name: string;
    warning?: string;
  } | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const data = loadData();
    setAppData(data);

    // Set initial selections
    if (data.groups.length > 0) {
      const firstGroup = data.groups[0];
      setSelectedGroupId(firstGroup.id);

      // Find first item in first group
      const firstItem = data.items.find((item) => item.groupId === firstGroup.id);
      if (firstItem) {
        setSelectedItemId(firstItem.id);
      }
    }

    setIsLoading(false);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      saveData(appData);
    }
  }, [appData, isLoading]);

  // Computed values
  const selectedGroup = appData.groups.find((g) => g.id === selectedGroupId) || null;
  const filteredItems = selectedGroupId
    ? appData.items.filter((item) => item.groupId === selectedGroupId)
    : [];
  const selectedItem = filteredItems.find((item) => item.id === selectedItemId) || null;
  const filteredEntries = selectedItemId
    ? appData.entries.filter((entry) => entry.itemId === selectedItemId)
    : [];

  // Summary counts for current group
  const totalItemsInGroup = filteredItems.length;
  const itemIdsInGroup = filteredItems.map((item) => item.id);
  const totalEntriesInGroup = appData.entries.filter((entry) =>
    itemIdsInGroup.includes(entry.itemId)
  ).length;

  // Generate unique ID
  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  };

  // Group handlers
  const handleGroupChange = (groupId: string) => {
    setSelectedGroupId(groupId);

    // Reset selected item when group changes
    const firstItemInGroup = appData.items.find((item) => item.groupId === groupId);
    setSelectedItemId(firstItemInGroup?.id || null);
  };

  // Group CRUD handlers
  const openAddGroupModal = () => {
    setEditingGroup(null);
    setIsGroupModalOpen(true);
  };

  const openEditGroupModal = (id: string) => {
    const group = appData.groups.find((g) => g.id === id);
    if (group) {
      setEditingGroup(group);
      setIsGroupModalOpen(true);
    }
  };

  const handleSaveGroup = (name: string, description?: string) => {
    if (editingGroup) {
      // Edit existing group
      setAppData((prev) => ({
        ...prev,
        groups: prev.groups.map((group) =>
          group.id === editingGroup.id
            ? { ...group, name, description, updatedAt: new Date().toISOString() }
            : group
        ),
      }));
      console.log('Group updated:', editingGroup.id);
    } else {
      // Add new group
      const newGroup: Group = {
        id: generateId(),
        name,
        description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAppData((prev) => ({
        ...prev,
        groups: [...prev.groups, newGroup],
      }));

      setSelectedGroupId(newGroup.id);
      console.log('Group added:', newGroup.name);
    }
  };

  const openDeleteGroupModal = (id: string) => {
    const group = appData.groups.find((g) => g.id === id);
    if (!group) return;

    const itemCount = appData.items.filter((item) => item.groupId === id).length;
    const itemIds = appData.items.filter((item) => item.groupId === id).map((item) => item.id);
    const entryCount = appData.entries.filter((entry) => itemIds.includes(entry.itemId)).length;

    let warning = '';
    if (itemCount > 0 || entryCount > 0) {
      warning = `This will also delete ${itemCount} item(s) and ${entryCount} entry(ies) associated with this group.`;
    }

    setDeleteTarget({
      type: 'group',
      id,
      name: group.name,
      warning,
    });
    setIsDeleteModalOpen(true);
  };

  const handleDeleteGroup = (id: string) => {
    // Delete all items and entries associated with this group
    const itemsToDelete = appData.items.filter((item) => item.groupId === id);
    const itemIdsToDelete = itemsToDelete.map((item) => item.id);

    setAppData((prev) => ({
      ...prev,
      groups: prev.groups.filter((group) => group.id !== id),
      items: prev.items.filter((item) => item.groupId !== id),
      entries: prev.entries.filter((entry) => !itemIdsToDelete.includes(entry.itemId)),
    }));

    // Reset selection if deleted group was selected
    if (selectedGroupId === id) {
      const remainingGroups = appData.groups.filter((g) => g.id !== id);
      setSelectedGroupId(remainingGroups[0]?.id || null);
      setSelectedItemId(null);
    }

    console.log('Group deleted:', id);
  };

  // Item CRUD handlers
  const openAddItemModal = () => {
    setEditingItem(null);
    setIsItemModalOpen(true);
  };

  const openEditItemModal = (id: string) => {
    const item = appData.items.find((i) => i.id === id);
    if (item) {
      setEditingItem(item);
      setIsItemModalOpen(true);
    }
  };

  const handleSaveItem = (groupId: string, code: string, title: string, description?: string) => {
    if (editingItem) {
      // Edit existing item
      setAppData((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === editingItem.id
            ? { ...item, groupId, code, title, description, updatedAt: new Date().toISOString() }
            : item
        ),
      }));
      console.log('Item updated:', editingItem.id);
    } else {
      // Add new item
      const newItem: Item = {
        id: generateId(),
        groupId,
        code,
        title,
        description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAppData((prev) => ({
        ...prev,
        items: [...prev.items, newItem],
      }));

      setSelectedItemId(newItem.id);
      console.log('Item added:', newItem.title);
    }
  };

  const openDeleteItemModal = (id: string) => {
    const item = appData.items.find((i) => i.id === id);
    if (!item) return;

    const entryCount = appData.entries.filter((entry) => entry.itemId === id).length;

    let warning = '';
    if (entryCount > 0) {
      warning = `This will also delete ${entryCount} entry(ies) associated with this item.`;
    }

    setDeleteTarget({
      type: 'item',
      id,
      name: `${item.code} - ${item.title}`,
      warning,
    });
    setIsDeleteModalOpen(true);
  };

  const handleDeleteItem = (id: string) => {
    // Delete all entries associated with this item
    setAppData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
      entries: prev.entries.filter((entry) => entry.itemId !== id),
    }));

    // Reset selection if deleted item was selected
    if (selectedItemId === id) {
      setSelectedItemId(null);
    }

    console.log('Item deleted:', id);
  };

  // Entry CRUD handlers
  const openAddEntryModal = () => {
    setEditingEntry(null);
    setIsEntryModalOpen(true);
  };

  const openEditEntryModal = (id: string) => {
    const entry = appData.entries.find((e) => e.id === id);
    if (entry) {
      setEditingEntry(entry);
      setIsEntryModalOpen(true);
    }
  };

  const handleSaveEntry = (
    period: string,
    type: EntryType,
    value: string | number,
    notes?: string
  ) => {
    if (editingEntry) {
      // Edit existing entry
      setAppData((prev) => ({
        ...prev,
        entries: prev.entries.map((entry) =>
          entry.id === editingEntry.id
            ? { ...entry, period, type, value, notes, updatedAt: new Date().toISOString() }
            : entry
        ),
      }));
      console.log('Entry updated:', editingEntry.id);
    } else {
      // Add new entry
      if (!selectedItemId) {
        console.error('No item selected');
        return;
      }

      const newEntry: Entry = {
        id: generateId(),
        itemId: selectedItemId,
        period,
        type,
        value,
        notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAppData((prev) => ({
        ...prev,
        entries: [...prev.entries, newEntry],
      }));

      console.log('Entry added:', newEntry.period);
    }
  };

  const openDeleteEntryModal = (id: string) => {
    const entry = appData.entries.find((e) => e.id === id);
    if (!entry) return;

    setDeleteTarget({
      type: 'entry',
      id,
      name: `${entry.type} - ${entry.period}`,
      warning: undefined,
    });
    setIsDeleteModalOpen(true);
  };

  const handleDeleteEntry = (id: string) => {
    setAppData((prev) => ({
      ...prev,
      entries: prev.entries.filter((entry) => entry.id !== id),
    }));
    console.log('Entry deleted:', id);
  };

  // Confirm delete handler
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    switch (deleteTarget.type) {
      case 'group':
        handleDeleteGroup(deleteTarget.id);
        break;
      case 'item':
        handleDeleteItem(deleteTarget.id);
        break;
      case 'entry':
        handleDeleteEntry(deleteTarget.id);
        break;
    }

    setDeleteTarget(null);
  };

  // Export handler
  const openExportModal = () => {
    setIsExportModalOpen(true);
  };

  const handleExport = (format: 'csv' | 'json', scope: 'all' | 'current') => {
    if (scope === 'all') {
      // Export all data
      if (format === 'csv') {
        exportToCSV(appData);
      } else {
        exportToJSON(appData);
      }
      console.log(`Exported all data as ${format.toUpperCase()}`);
    } else {
      // Export current group only
      if (!selectedGroupId) {
        console.error('No group selected');
        return;
      }

      if (format === 'csv') {
        exportGroupToCSV(selectedGroupId, appData);
      } else {
        exportGroupToJSON(selectedGroupId, appData);
      }
      console.log(`Exported group '${selectedGroup?.name}' as ${format.toUpperCase()}`);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col md:h-screen">
      {/* Header - Always visible */}
      <Header />

      {/* Main Content Area - Responsive Layout */}
      <main className="flex flex-1 flex-col md:flex-row md:overflow-hidden">
        {/* Sidebar - Full width on mobile, fixed width on desktop */}
        <div className="w-full md:w-72 md:overflow-y-auto md:overflow-hidden border-b md:border-b-0 md:border-r border-border-primary">
          <Sidebar
            groups={appData.groups}
            selectedGroup={selectedGroup?.name || ''}
            selectedGroupId={selectedGroupId}
            onGroupChange={(name) => {
              const group = appData.groups.find((g) => g.name === name);
              if (group) {
                handleGroupChange(group.id);
              }
            }}
            onAddGroup={openAddGroupModal}
            onEditGroup={openEditGroupModal}
            onDeleteGroup={openDeleteGroupModal}
            items={filteredItems}
            totalItemsInGroup={totalItemsInGroup}
            totalEntriesInGroup={totalEntriesInGroup}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onAddItem={openAddItemModal}
            onEditItem={openEditItemModal}
            onDeleteItem={openDeleteItemModal}
            onExport={openExportModal}
          />
        </div>

        {/* Entries Table - Full width on mobile, flexible on desktop */}
        <div className="flex-1 md:overflow-hidden">
          <EntriesTable
            groupName={selectedGroup?.name || ''}
            item={selectedItem}
            entries={filteredEntries}
            onAddEntry={openAddEntryModal}
            onEditEntry={openEditEntryModal}
            onDeleteEntry={openDeleteEntryModal}
            onExport={openExportModal}
          />
        </div>
      </main>

      {/* Modals */}
      <GroupModal
        isOpen={isGroupModalOpen}
        onClose={() => {
          setIsGroupModalOpen(false);
          setEditingGroup(null);
        }}
        onSave={handleSaveGroup}
        group={editingGroup}
      />

      <ItemModal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        onSave={handleSaveItem}
        item={editingItem}
        groups={appData.groups}
        existingItems={appData.items}
        currentGroupId={selectedGroupId || undefined}
      />

      <EntryModal
        isOpen={isEntryModalOpen}
        onClose={() => setIsEntryModalOpen(false)}
        onSave={handleSaveEntry}
        entry={editingEntry}
        itemId={selectedItemId || ''}
        item={selectedItem}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
        currentGroupName={selectedGroup?.name}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title={`Delete ${deleteTarget?.type || 'Item'}?`}
        message={`Are you sure you want to delete this ${deleteTarget?.type || 'item'}?`}
        itemName={deleteTarget?.name}
        warningMessage={deleteTarget?.warning}
      />
    </div>
  );
}
