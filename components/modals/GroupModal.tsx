'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../Modal';
import Button from '../Button';
import { Group } from '@/types/models';
import { validateGroup } from '@/lib/validation';

interface GroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, description?: string) => void;
  group?: Group | null; // If provided, we're editing
}

export default function GroupModal({ isOpen, onClose, onSave, group }: GroupModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const isEditMode = !!group;

  // Populate form when editing
  useEffect(() => {
    if (group) {
      setName(group.name);
      setDescription(group.description || '');
    } else {
      setName('');
      setDescription('');
    }
    setErrors([]);
  }, [group, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    // Validate
    const validation = validateGroup({ name, description });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsSaving(true);
    onSave(name.trim(), description.trim() || undefined);
    setIsSaving(false);
    handleClose();
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setErrors([]);
    setIsSaving(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditMode ? 'Edit Group' : 'Add New Group'}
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

        {/* Name field */}
        <div>
          <label htmlFor="group-name" className="block text-sm font-medium text-text-primary mb-2">
            Group Name <span className="text-error">*</span>
          </label>
          <input
            id="group-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Marketing Campaigns"
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
            maxLength={100}
          />
        </div>

        {/* Description field */}
        <div>
          <label
            htmlFor="group-description"
            className="block text-sm font-medium text-text-primary mb-2"
          >
            Description <span className="text-xs text-text-tertiary">(Optional)</span>
          </label>
          <textarea
            id="group-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of this group..."
            rows={3}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={handleClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSaving}>
            {isSaving ? 'Saving...' : isEditMode ? 'Update Group' : 'Add Group'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
