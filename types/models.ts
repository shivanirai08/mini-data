// Data models for the Mini Data application

export interface Group {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Item {
  id: string;
  groupId: string;
  code: string; // Must be unique across all items
  title: string; // Required
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export type EntryType = 'Annual' | 'Quarterly' | 'Monthly' | 'Custom';

export interface Entry {
  id: string;
  itemId: string;
  period: string; // Format: YYYY or YYYY-QN (e.g., "2024" or "2024-Q1")
  type: EntryType; // Required
  value: string | number; // Required
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Helper types for creating new entities (without generated fields)
export type CreateGroup = Omit<Group, 'id' | 'createdAt' | 'updatedAt'>;
export type CreateItem = Omit<Item, 'id' | 'createdAt' | 'updatedAt'>;
export type CreateEntry = Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>;

// Helper types for updating entities (all fields optional except id)
export type UpdateGroup = Partial<Omit<Group, 'id' | 'createdAt'>> & { id: string };
export type UpdateItem = Partial<Omit<Item, 'id' | 'createdAt'>> & { id: string };
export type UpdateEntry = Partial<Omit<Entry, 'id' | 'createdAt'>> & { id: string };

// Application state structure
export interface AppData {
  groups: Group[];
  items: Item[];
  entries: Entry[];
}
