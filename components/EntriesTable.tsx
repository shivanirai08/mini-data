'use client';

import React from 'react';
import Button from './Button';
import Breadcrumb from './Breadcrumb';
import Badge from './Badge';
import {
  FileText,
  Download,
  ClipboardList,
  Pencil,
  Trash2,
} from 'lucide-react';

interface Entry {
  id: string;
  period: string;
  type: string;
  value: string | number;
  notes?: string;
}

interface Item {
  id: string;
  code: string;
  title: string;
  description?: string;
}

interface EntriesTableProps {
  groupName: string;
  item: Item | null;
  entries: Entry[];
  onAddEntry: () => void;
  onEditEntry: (id: string) => void;
  onDeleteEntry: (id: string) => void;
  onExport: () => void;
}

export default function EntriesTable({
  groupName,
  item,
  entries,
  onAddEntry,
  onEditEntry,
  onDeleteEntry,
  onExport,
}: EntriesTableProps) {
  if (!item) {
    return (
      <div className="flex h-full items-center justify-center bg-bg-secondary">
        <div className="text-center">
          <FileText className="mx-auto h-16 w-16 text-text-tertiary" />
          <h3 className="mt-4 text-lg font-medium text-text-primary">
            No item selected
          </h3>
          <p className="mt-2 text-sm text-text-secondary">
            Select an item from the sidebar to view its entries
          </p>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [groupName, item.title, 'Entries'];

  // Format value with thousand separators
  const formatValue = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    return num.toLocaleString();
  };

  return (
    <div className="flex h-full flex-col bg-bg-secondary">
      {/* Breadcrumb and Export - Hidden on mobile */}
      <div className="hidden md:flex items-center justify-between bg-bg-primary border-b border-border-primary px-8 py-6 pb-7">
        <Breadcrumb items={breadcrumbItems} />
        <Button variant="primary" size="md" onClick={onExport}>
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Mobile Title - Visible on mobile only */}
      <div className="md:hidden bg-bg-primary border-b border-border-primary px-4 py-4">
        <h2 className="text-lg font-semibold text-text-primary">
          {item.title}
        </h2>
        <p className="text-sm text-text-tertiary mt-1">{item.code}</p>
      </div>

      {/* Table Section */}
      <div className="flex-1 overflow-auto p-4 md:p-8">
        {entries.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <ClipboardList className="mx-auto h-12 w-12 text-text-tertiary" />
              <h3 className="mt-3 text-base font-medium text-text-primary">
                No entries yet
              </h3>
              <p className="mt-2 text-sm text-text-secondary">
                Click &quot;Add Entry&quot; to record data for this item
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={onAddEntry}
                className="mt-4"
              >
                + Add Entry
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-bg-primary rounded-xl border border-border-primary overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border-primary">
              <h2 className="text-lg font-semibold text-text-primary">
                Entries
              </h2>
              <button
                onClick={onAddEntry}
                className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
              >
                + Add Entry
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border-primary">
                <thead className="bg-bg-secondary">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
                    >
                      Period
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
                    >
                      Type
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
                    >
                      Value
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
                    >
                      Notes
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-bg-primary divide-y divide-border-primary">
                  {entries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="hover:bg-bg-secondary transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-text-primary">
                          {entry.period}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge type={entry.type}>{entry.type}</Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-text-primary">
                          {formatValue(entry.value)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-text-secondary">
                          {entry.notes || '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onEditEntry(entry.id)}
                            className="p-1.5 rounded hover:bg-bg-tertiary text-text-tertiary hover:text-text-primary transition-colors"
                            aria-label="Edit entry"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteEntry(entry.id)}
                            className="p-1.5 rounded hover:bg-red-50 text-error transition-colors"
                            aria-label="Delete entry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
