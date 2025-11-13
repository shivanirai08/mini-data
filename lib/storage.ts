import { AppData, Group, Item, Entry } from '@/types/models';

const STORAGE_KEY = 'mini-data-app';

// Default initial data
const getDefaultData = (): AppData => ({
  groups: [
    {
      id: '1',
      name: 'Marketing Campaigns',
      description: 'Marketing and advertising data',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Sales Data',
      description: 'Sales metrics and performance',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Operations',
      description: 'Operational metrics',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  items: [
    {
      id: '1',
      groupId: '1',
      code: 'ITM001',
      title: 'Q1 Ad Spend',
      description: 'Total spend across all platforms',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      groupId: '1',
      code: 'ITM002',
      title: 'Social Media Engagement',
      description: 'Likes, shares, and comments',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      groupId: '1',
      code: 'ITM003',
      title: 'Website Traffic',
      description: 'Unique visitors and page views',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  entries: [
    {
      id: '1',
      itemId: '3',
      period: '2024',
      type: 'Annual',
      value: '125000',
      notes: 'Total visitors for 2024',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      itemId: '3',
      period: '2024-Q1',
      type: 'Quarterly',
      value: '30000',
      notes: 'First quarter data',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      itemId: '3',
      period: '2024-Q2',
      type: 'Quarterly',
      value: '35000',
      notes: 'Second quarter data',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      itemId: '3',
      period: '2023',
      type: 'Annual',
      value: '110000',
      notes: 'Previous year data',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
});

// Load data from localStorage
export const loadData = (): AppData => {
  if (typeof window === 'undefined') {
    return getDefaultData();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed;
    }
  } catch (error) {
    console.error('Error loading data from localStorage:', error);
  }

  return getDefaultData();
};

// Save data to localStorage
export const saveData = (data: AppData): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data to localStorage:', error);
  }
};

// Clear all data from localStorage
export const clearData = (): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing data from localStorage:', error);
  }
};

// Reset to default data
export const resetData = (): AppData => {
  const defaultData = getDefaultData();
  saveData(defaultData);
  return defaultData;
};

// Individual entity helpers
export const saveGroups = (groups: Group[], currentData: AppData): void => {
  saveData({ ...currentData, groups });
};

export const saveItems = (items: Item[], currentData: AppData): void => {
  saveData({ ...currentData, items });
};

export const saveEntries = (entries: Entry[], currentData: AppData): void => {
  saveData({ ...currentData, entries });
};
