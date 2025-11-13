'use client';

import React, { useState, useEffect } from 'react';
import Modal from '../Modal';
import Button from '../Button';
import { Entry, EntryType, Item } from '@/types/models';
import { validateEntry } from '@/lib/validation';

interface EntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (period: string, type: EntryType, value: string | number, notes?: string) => void;
  entry?: Entry | null; // If provided, we're editing
  itemId: string; // The item this entry belongs to
  item?: Item | null; // The item object to show details
}

const entryTypes: EntryType[] = ['Annual', 'Quarterly', 'Monthly', 'Custom'];

export default function EntryModal({ isOpen, onClose, onSave, entry, itemId, item }: EntryModalProps) {
  const [period, setPeriod] = useState('');
  const [type, setType] = useState<EntryType>('Annual');
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const isEditMode = !!entry;

  // Populate form when editing
  useEffect(() => {
    if (entry) {
      setPeriod(entry.period);
      setType(entry.type);
      setValue(entry.value.toString());
      setNotes(entry.notes || '');
    } else {
      setPeriod('');
      setType('Annual');
      setValue('');
      setNotes('');
    }
    setErrors([]);
  }, [entry, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    // Validate
    const validation = validateEntry({
      itemId,
      period,
      type,
      value,
      notes,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsSaving(true);
    onSave(period.trim(), type, value.trim(), notes.trim() || undefined);
    setIsSaving(false);
    handleClose();
  };

  const handleClose = () => {
    setPeriod('');
    setType('Annual');
    setValue('');
    setNotes('');
    setErrors([]);
    setIsSaving(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditMode ? 'Edit Entry' : 'Add New Entry'}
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

        {/* Item Information */}
        {item && (
          <div className="bg-bg-tertiary border border-border-primary rounded-md px-3 py-1">
            <p className="text-xs text-text-tertiary mb-1">{isEditMode ? 'Editing entry for:' : 'Adding entry for:'}</p>
            <p className="text-sm font-semibold text-text-primary">{item.title}</p>
            <p className="text-xs text-text-tertiary font-mono">{item.code}</p>
          </div>
        )}

        {/* Period field */}
        <div>
          <label htmlFor="entry-period" className="block text-sm font-medium text-text-primary mb-2">
            Period <span className="text-error">*</span>
          </label>
          <input
            id="entry-period"
            type="text"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            placeholder="e.g., 2024 or 2024-Q1"
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
          <p className="mt-1 text-xs text-text-tertiary">
            Format: YYYY (e.g., &quot;2024&quot;) or YYYY-QN (e.g., &quot;2024-Q1&quot;)
          </p>
        </div>

        {/* Type field */}
        <div>
          <label htmlFor="entry-type" className="block text-sm font-medium text-text-primary mb-2">
            Type <span className="text-error">*</span>
          </label>
          <select
            id="entry-type"
            value={type}
            onChange={(e) => setType(e.target.value as EntryType)}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          >
            {entryTypes.map((entryType) => (
              <option key={entryType} value={entryType}>
                {entryType}
              </option>
            ))}
          </select>
        </div>

        {/* Value field */}
        <div>
          <label htmlFor="entry-value" className="block text-sm font-medium text-text-primary mb-2">
            Value <span className="text-error">*</span>
          </label>
          <input
            id="entry-value"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g., 125000"
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
          <p className="mt-1 text-xs text-text-tertiary">Enter a numeric value</p>
        </div>

        {/* Notes field */}
        <div>
          <label
            htmlFor="entry-notes"
            className="block text-sm font-medium text-text-primary mb-2"
          >
            Notes <span className="text-xs text-text-tertiary">(Optional)</span>
          </label>
          <textarea
            id="entry-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes about this entry..."
            rows={3}
            className="w-full px-3 py-2 text-sm bg-bg-primary border border-border-primary rounded-md text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-3 pt-0">
          <Button type="button" variant="outline" onClick={handleClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSaving}>
            {isSaving ? 'Saving...' : isEditMode ? 'Update Entry' : 'Add Entry'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
