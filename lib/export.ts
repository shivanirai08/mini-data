import { Group, Item, Entry, AppData } from '@/types/models';

// Export entire dataset as JSON
export const exportToJSON = (data: AppData, filename: string = 'mini-data-export.json'): void => {
  const jsonString = JSON.stringify(data, null, 2);
  downloadFile(jsonString, filename, 'application/json');
};

// Export specific group data as JSON
export const exportGroupToJSON = (
  groupId: string,
  data: AppData,
  filename?: string
): void => {
  const group = data.groups.find((g) => g.id === groupId);
  if (!group) return;

  const items = data.items.filter((item) => item.groupId === groupId);
  const itemIds = items.map((item) => item.id);
  const entries = data.entries.filter((entry) => itemIds.includes(entry.itemId));

  const exportData = {
    group,
    items,
    entries,
  };

  const jsonString = JSON.stringify(exportData, null, 2);
  const defaultFilename = `${group.name.toLowerCase().replace(/\s+/g, '-')}-export.json`;
  downloadFile(jsonString, filename || defaultFilename, 'application/json');
};

// Export all data as CSV (flattened view)
export const exportToCSV = (data: AppData, filename: string = 'mini-data-export.csv'): void => {
  const rows: string[][] = [];

  // Header row
  rows.push([
    'Group Name',
    'Item Code',
    'Item Title',
    'Item Description',
    'Entry Period',
    'Entry Type',
    'Entry Value',
    'Entry Notes',
  ]);

  // Data rows
  data.groups.forEach((group) => {
    const groupItems = data.items.filter((item) => item.groupId === group.id);

    groupItems.forEach((item) => {
      const itemEntries = data.entries.filter((entry) => entry.itemId === item.id);

      if (itemEntries.length === 0) {
        // Item with no entries
        rows.push([
          group.name,
          item.code,
          item.title,
          item.description || '',
          '',
          '',
          '',
          '',
        ]);
      } else {
        // Item with entries
        itemEntries.forEach((entry) => {
          rows.push([
            group.name,
            item.code,
            item.title,
            item.description || '',
            entry.period,
            entry.type,
            entry.value.toString(),
            entry.notes || '',
          ]);
        });
      }
    });
  });

  const csvString = rows.map((row) => row.map(escapeCSVValue).join(',')).join('\n');
  downloadFile(csvString, filename, 'text/csv');
};

// Export specific group data as CSV
export const exportGroupToCSV = (
  groupId: string,
  data: AppData,
  filename?: string
): void => {
  const group = data.groups.find((g) => g.id === groupId);
  if (!group) return;

  const rows: string[][] = [];

  // Header row
  rows.push([
    'Item Code',
    'Item Title',
    'Item Description',
    'Entry Period',
    'Entry Type',
    'Entry Value',
    'Entry Notes',
  ]);

  const items = data.items.filter((item) => item.groupId === groupId);

  items.forEach((item) => {
    const entries = data.entries.filter((entry) => entry.itemId === item.id);

    if (entries.length === 0) {
      rows.push([item.code, item.title, item.description || '', '', '', '', '']);
    } else {
      entries.forEach((entry) => {
        rows.push([
          item.code,
          item.title,
          item.description || '',
          entry.period,
          entry.type,
          entry.value.toString(),
          entry.notes || '',
        ]);
      });
    }
  });

  const csvString = rows.map((row) => row.map(escapeCSVValue).join(',')).join('\n');
  const defaultFilename = `${group.name.toLowerCase().replace(/\s+/g, '-')}-export.csv`;
  downloadFile(csvString, filename || defaultFilename, 'text/csv');
};

// Helper function to escape CSV values
function escapeCSVValue(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

// Helper function to trigger download
function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Generate summary report as text
export const generateSummaryReport = (data: AppData): string => {
  const report: string[] = [];

  report.push('MINI DATA - SUMMARY REPORT');
  report.push('='.repeat(50));
  report.push('');
  report.push(`Generated: ${new Date().toLocaleString()}`);
  report.push('');
  report.push(`Total Groups: ${data.groups.length}`);
  report.push(`Total Items: ${data.items.length}`);
  report.push(`Total Entries: ${data.entries.length}`);
  report.push('');
  report.push('='.repeat(50));
  report.push('');

  data.groups.forEach((group) => {
    const items = data.items.filter((item) => item.groupId === group.id);
    const itemIds = items.map((item) => item.id);
    const entries = data.entries.filter((entry) => itemIds.includes(entry.itemId));

    report.push(`GROUP: ${group.name}`);
    if (group.description) {
      report.push(`Description: ${group.description}`);
    }
    report.push(`Items: ${items.length}`);
    report.push(`Entries: ${entries.length}`);
    report.push('');

    items.forEach((item) => {
      const itemEntries = data.entries.filter((entry) => entry.itemId === item.id);
      report.push(`  - ${item.code}: ${item.title} (${itemEntries.length} entries)`);
    });

    report.push('');
    report.push('-'.repeat(50));
    report.push('');
  });

  return report.join('\n');
};
