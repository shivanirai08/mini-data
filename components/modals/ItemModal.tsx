'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../Modal';
import Button from '../Button';
import { Group, Item } from '@/types/models';
import { validateItem } from '@/lib/validation';

interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (groupId: string, code: string, title: string, description?: string) => void;
  item?: Item | null; // If provided, we're editing
  groups: Group[];
  existingItems: Item[];
  currentGroupId?: string; // Pre-select this group when adding
}

export default function ItemModal({
  isOpen,
  onClose,
  onSave,
  item,
  groups,
  existingItems,
  currentGroupId,
}: ItemModalProps) {
  const [groupId, setGroupId] = useState('');
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const isEditMode = !!item;

  // Populate form when editing or set default group
  useEffect(() => {
    if (item) {
      setGroupId(item.groupId);
      setCode(item.code);
      setTitle(item.title);
      setDescription(item.description || '');
    } else {
      setGroupId(currentGroupId || (groups.length > 0 ? groups[0].id : ''));
      setCode('');
      setTitle('');
      setDescription('');
    }
    setErrors([]);
  }, [item, currentGroupId, groups, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    // Validate
    const validation = validateItem(
      { groupId, code, title, description },
      existingItems,
      item?.id
    );

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsSaving(true);
    onSave(groupId, code.trim(), title.trim(), description.trim() || undefined);
    setIsSaving(false);
    handleClose();
  };

  const handleClose = () => {
    setGroupId('');
    setCode('');
    setTitle('');
    setDescription('');
    setErrors([]);
    setIsSaving(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditMode ? 'Edit Item' : 'Add New Item'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Error messages */}
        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <ul className="list-disc list-inside text-sm text-red-700">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Group selection */}
        <div>
          <label htmlFor="item-group" className="block text-sm font-medium text-text-primary mb-2">
            Group <span className="text-error">*</span>
          </label>
          <select
            id="item-group"
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            {groups.length === 0 ? (
              <option value="">No groups available</option>
            ) : (
              groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Code field */}
        <div>
          <label htmlFor="item-code" className="block text-sm font-medium text-text-primary mb-2">
            Item Code <span className="text-error">*</span>
          </label>
          <input
            id="item-code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g., ITM001"
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-mono"
            required
            maxLength={50}
          />
          <p className="mt-1 text-xs text-text-tertiary">Must be unique across all items</p>
        </div>

        {/* Title field */}
        <div>
          <label htmlFor="item-title" className="block text-sm font-medium text-text-primary mb-2">
            Title <span className="text-error">*</span>
          </label>
          <input
            id="item-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Q1 Ad Spend"
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
            maxLength={200}
          />
        </div>

        {/* Description field */}
        <div>
          <label
            htmlFor="item-description"
            className="block text-sm font-medium text-text-primary mb-2"
          >
            Description <span className="text-xs text-text-tertiary">(Optional)</span>
          </label>
          <textarea
            id="item-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of this item..."
            rows={3}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={handleClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSaving || groups.length === 0}>
            {isSaving ? 'Saving...' : isEditMode ? 'Update Item' : 'Add Item'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
