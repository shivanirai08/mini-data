import { Group, Item, Entry, CreateGroup, CreateItem, CreateEntry } from '@/types/models';

// Validation result type
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

// Helper to create validation result
const createResult = (valid: boolean, errors: string[] = []): ValidationResult => ({
  valid,
  errors,
});

// Group validation
export const validateGroup = (group: CreateGroup): ValidationResult => {
  const errors: string[] = [];

  if (!group.name || group.name.trim().length === 0) {
    errors.push('Group name is required');
  }

  if (group.name && group.name.length > 100) {
    errors.push('Group name must be less than 100 characters');
  }

  return createResult(errors.length === 0, errors);
};

// Item validation
export const validateItem = (
  item: CreateItem,
  existingItems: Item[],
  itemIdToExclude?: string
): ValidationResult => {
  const errors: string[] = [];

  // Title is required
  if (!item.title || item.title.trim().length === 0) {
    errors.push('Item title is required');
  }

  if (item.title && item.title.length > 200) {
    errors.push('Item title must be less than 200 characters');
  }

  // Code is required
  if (!item.code || item.code.trim().length === 0) {
    errors.push('Item code is required');
  }

  if (item.code && item.code.length > 50) {
    errors.push('Item code must be less than 50 characters');
  }

  // Code must be unique (excluding the item being edited)
  if (item.code) {
    const isDuplicate = existingItems.some(
      (existingItem) =>
        existingItem.code.toLowerCase() === item.code.toLowerCase() &&
        existingItem.id !== itemIdToExclude
    );

    if (isDuplicate) {
      errors.push('Item code must be unique. This code is already in use.');
    }
  }

  // GroupId is required
  if (!item.groupId || item.groupId.trim().length === 0) {
    errors.push('Group is required');
  }

  return createResult(errors.length === 0, errors);
};

// Period format validation (YYYY or YYYY-QN)
export const validatePeriodFormat = (period: string): boolean => {
  if (!period) return false;

  // Match YYYY format (e.g., "2024")
  const yearPattern = /^\d{4}$/;
  if (yearPattern.test(period)) {
    const year = parseInt(period, 10);
    return year >= 1900 && year <= 2100;
  }

  // Match YYYY-QN format (e.g., "2024-Q1")
  const quarterPattern = /^(\d{4})-Q([1-4])$/;
  const match = period.match(quarterPattern);
  if (match) {
    const year = parseInt(match[1], 10);
    return year >= 1900 && year <= 2100;
  }

  return false;
};

// Entry validation
export const validateEntry = (entry: CreateEntry): ValidationResult => {
  const errors: string[] = [];

  // ItemId is required
  if (!entry.itemId || entry.itemId.trim().length === 0) {
    errors.push('Item is required');
  }

  // Period is required and must match format
  if (!entry.period || entry.period.trim().length === 0) {
    errors.push('Period is required');
  } else if (!validatePeriodFormat(entry.period)) {
    errors.push('Period must be in format YYYY (e.g., "2024") or YYYY-QN (e.g., "2024-Q1")');
  }

  // Type is required
  if (!entry.type) {
    errors.push('Entry type is required');
  }

  // Value is required
  if (entry.value === null || entry.value === undefined || entry.value === '') {
    errors.push('Value is required');
  } else {
    // Validate value is a valid number
    const numValue = typeof entry.value === 'string' ? parseFloat(entry.value) : entry.value;
    if (isNaN(numValue)) {
      errors.push('Value must be a valid number');
    }
  }

  return createResult(errors.length === 0, errors);
};

// Validate update operations (ensure ID exists)
export const validateUpdateGroup = (group: Partial<Group> & { id: string }): ValidationResult => {
  const errors: string[] = [];

  if (!group.id || group.id.trim().length === 0) {
    errors.push('Group ID is required for update');
  }

  if (group.name !== undefined) {
    if (!group.name || group.name.trim().length === 0) {
      errors.push('Group name is required');
    }
    if (group.name && group.name.length > 100) {
      errors.push('Group name must be less than 100 characters');
    }
  }

  return createResult(errors.length === 0, errors);
};

export const validateUpdateItem = (
  item: Partial<Item> & { id: string },
  existingItems: Item[]
): ValidationResult => {
  const errors: string[] = [];

  if (!item.id || item.id.trim().length === 0) {
    errors.push('Item ID is required for update');
  }

  if (item.title !== undefined) {
    if (!item.title || item.title.trim().length === 0) {
      errors.push('Item title is required');
    }
    if (item.title && item.title.length > 200) {
      errors.push('Item title must be less than 200 characters');
    }
  }

  if (item.code !== undefined) {
    if (!item.code || item.code.trim().length === 0) {
      errors.push('Item code is required');
    }
    if (item.code && item.code.length > 50) {
      errors.push('Item code must be less than 50 characters');
    }

    // Code must be unique (excluding the item being edited)
    if (item.code) {
      const isDuplicate = existingItems.some(
        (existingItem) =>
          existingItem.code.toLowerCase() === item.code!.toLowerCase() &&
          existingItem.id !== item.id
      );

      if (isDuplicate) {
        errors.push('Item code must be unique. This code is already in use.');
      }
    }
  }

  return createResult(errors.length === 0, errors);
};

export const validateUpdateEntry = (entry: Partial<Entry> & { id: string }): ValidationResult => {
  const errors: string[] = [];

  if (!entry.id || entry.id.trim().length === 0) {
    errors.push('Entry ID is required for update');
  }

  if (entry.period !== undefined) {
    if (!entry.period || entry.period.trim().length === 0) {
      errors.push('Period is required');
    } else if (!validatePeriodFormat(entry.period)) {
      errors.push('Period must be in format YYYY (e.g., "2024") or YYYY-QN (e.g., "2024-Q1")');
    }
  }

  if (entry.value !== undefined) {
    if (entry.value === null || entry.value === '') {
      errors.push('Value is required');
    } else {
      const numValue = typeof entry.value === 'string' ? parseFloat(entry.value) : entry.value;
      if (isNaN(numValue)) {
        errors.push('Value must be a valid number');
      }
    }
  }

  return createResult(errors.length === 0, errors);
};
