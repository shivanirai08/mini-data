'use client';

import React, { useState } from 'react';
import Modal from '../Modal';
import Button from '../Button';
import { Download } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (format: 'csv' | 'json', scope: 'all' | 'current') => void;
  currentGroupName?: string;
}

export default function ExportModal({
  isOpen,
  onClose,
  onExport,
  currentGroupName,
}: ExportModalProps) {
  const [format, setFormat] = useState<'csv' | 'json'>('csv');
  const [scope, setScope] = useState<'all' | 'current'>('current');

  const handleExport = () => {
    onExport(format, scope);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Export Data" size="sm">
      <div className="space-y-4">
        <p className="text-sm text-text-secondary">
          Choose the format and scope for your export.
        </p>

        {/* Format selection */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Export Format
          </label>
          <div className="space-y-2">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="format"
                value="csv"
                checked={format === 'csv'}
                onChange={(e) => setFormat('csv')}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <span className="ml-2 text-sm text-text-primary">
                CSV (Comma-Separated Values)
              </span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="format"
                value="json"
                checked={format === 'json'}
                onChange={(e) => setFormat('json')}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <span className="ml-2 text-sm text-text-primary">JSON (JavaScript Object Notation)</span>
            </label>
          </div>
        </div>

        {/* Scope selection */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Export Scope
          </label>
          <div className="space-y-2">
            {currentGroupName && (
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="scope"
                  value="current"
                  checked={scope === 'current'}
                  onChange={(e) => setScope('current')}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <span className="ml-2 text-sm text-text-primary">
                  Current Group Only ({currentGroupName})
                </span>
              </label>
            )}
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="scope"
                value="all"
                checked={scope === 'all'}
                onChange={(e) => setScope('all')}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <span className="ml-2 text-sm text-text-primary">All Data (All Groups)</span>
            </label>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-border-primary">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
    </Modal>
  );
}
