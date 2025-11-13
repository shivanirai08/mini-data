'use client';

import React from 'react';
import Button from '../Button';
import { AlertTriangle, X } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  itemName?: string;
  warningMessage?: string;
}

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  itemName,
  warningMessage,
}: DeleteConfirmModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-30 transition-opacity"
        onClick={handleClose}
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
      />

      {/* Modal Content */}
      <div className="relative bg-bg-primary rounded-lg shadow-xl max-w-md w-full overflow-hidden flex flex-col z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-primary">
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-md hover:bg-bg-secondary text-text-tertiary hover:text-text-primary transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-4">
          <div className="space-y-4">
            {/* Warning Icon */}
            <div className="flex justify-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-error" />
              </div>
            </div>

            {/* Message */}
            <div className="text-center">
              <p className="text-sm text-text-primary">{message}</p>
              {itemName && (
                <p className="mt-2 text-sm font-semibold text-text-primary">
                  &quot;{itemName}&quot;
                </p>
              )}
            </div>

            {/* Warning Message */}
            {warningMessage && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-xs text-red-700">{warningMessage}</p>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-border-primary">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="button" variant="danger" onClick={handleConfirm}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
