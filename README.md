# Mini Data - Data Capture & Reporting Application

A simple, responsive web application for capturing and managing hierarchical data with Groups, Items, and Entries. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Features

### Core Functionality
- ✅ **Three-tier data model**: Groups → Items → Entries
- ✅ **Full CRUD operations** for all entities
- ✅ **Data validation**: Unique item codes, period format validation (YYYY or YYYY-QN)
- ✅ **LocalStorage persistence**: All data saves automatically
- ✅ **Export functionality**: Export to CSV or JSON (current group or all data)
- ✅ **Responsive design**: Mobile-first, works on all screen sizes

### User Experience
- ✅ **Light/Dark theme** toggle
- ✅ **Summary badges** showing item and entry counts per group
- ✅ **Delete confirmations** with cascade warnings
- ✅ **Search bar** in header
- ✅ **Clean modals** for all add/edit operations
- ✅ **Empty states** with helpful messages

## 📸 Screenshots

### Main Dashboard
![Dashboard](docs/dashboard.png)
*Main interface showing Groups, Items list, and Entries table*

### Dark Theme
![Dark Theme](docs/dark-theme.png)
*Dark mode support with theme toggle*

### Responsive View
![Responsive](docs/responsive.png)
*Mobile-optimized stacked layout*

### Edit Group
![Edit Group](docs/edit_group.png)
*Edit group with summary badges*

### Update Item
![Update Item](docs/update_item.png)
*Item modal with validation*

### Update Entry
![Update Entry](docs/update_entry.png)
*Entry modal showing item context*

### Delete Confirmation
![Delete Modal](docs/delete.png)
*Delete confirmation with cascade warning*

### Export Options
![Export](docs/export.png)
*Export dialog with format and scope selection*

### Empty State
![No Events](docs/no_event.png)
*Empty state with action button*

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: lucide-react
- **Storage**: Browser localStorage
- **Validation**: Custom validation utilities

## 📁 Project Structure

```
mini-data/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with ThemeProvider
│   ├── page.tsx             # Main page with state management
│   └── globals.css          # Global styles and CSS variables
├── components/              # React components
│   ├── modals/             # Modal components
│   │   ├── GroupModal.tsx
│   │   ├── ItemModal.tsx
│   │   ├── EntryModal.tsx
│   │   ├── ExportModal.tsx
│   │   └── DeleteConfirmModal.tsx
│   ├── Badge.tsx
│   ├── Breadcrumb.tsx
│   ├── Button.tsx
│   ├── EntriesTable.tsx
│   ├── Header.tsx
│   ├── ItemList.tsx
│   ├── Modal.tsx
│   └── Sidebar.tsx
├── contexts/
│   └── ThemeContext.tsx     # Theme management
├── lib/                     # Utility functions
│   ├── storage.ts          # localStorage operations
│   ├── validation.ts       # Data validation
│   └── export.ts           # CSV/JSON export
├── types/
│   └── models.ts           # TypeScript interfaces
├── docs/                   # Screenshots
├── sample-output/          # Sample export files
│   ├── marketing-campaigns-export.csv
│   └── marketing-campaigns-export.json
└── README.md
```

## 🎯 Design Decisions

### 1. Data Model Structure
**Decision**: Flat/normalized structure with references (IDs)
```typescript
{
  groups: [{ id, name, ... }],
  items: [{ id, groupId, code, ... }],
  entries: [{ id, itemId, period, ... }]
}
```
**Reason**:
- Matches RESTful API patterns
- Easier backend integration later
- No data duplication
- Standard practice for state management

### 2. LocalStorage vs Other Options
**Decision**: Browser localStorage
**Reason**:
- No backend required
- Instant data persistence
- Easy to replace with API calls later
- Suitable for single-user application

### 3. Validation Strategy
**Decision**: Centralized validation utilities
**Reason**:
- Reusable validation logic
- Consistent error messages
- Easy to test and maintain
- Separation of concerns

### 4. Component Architecture
**Decision**: Separate modals for each entity type
**Reason**:
- Single responsibility principle
- Easier to maintain and test
- Type-safe props
- Reusable base Modal component

### 5. State Management
**Decision**: React useState in main page component
**Reason**:
- Simple application scope
- No complex state sharing needed
- Easy to migrate to Redux/Zustand later
- Keeps codebase simple

### 6. Styling Approach
**Decision**: Tailwind CSS with CSS variables
**Reason**:
- Rapid development
- Consistent design system
- Easy theme switching
- Minimal custom CSS

### 7. Form Validation Timing
**Decision**: Validate on submit
**Reason**:
- Better UX (no errors while typing)
- Clear error display
- One validation point
- Standard form pattern

## 📊 Sample Output Files

Sample export files are available in `/sample-output/`:
- **CSV**: `marketing-campaigns-export.csv` - Flattened data structure
- **JSON**: `marketing-campaigns-export.json` - Nested data structure

Both formats include Group, Items, and Entries data.

## 🎨 Color Palette

- **Primary**: #10b981 (Emerald Green)
- **Primary Dark**: #059669
- **Primary Light**: #d1fae5
- **Error**: #ef4444 (Red)
- **Success**: #10b981 (Green)

Supports light and dark themes with automatic system preference detection.

## ✅ Validation Rules

### Item
- **Code**: Required, unique across all items, max 50 chars
- **Title**: Required, max 200 chars
- **Group**: Required

### Entry
- **Period**: Required, format YYYY (e.g., "2024") or YYYY-QN (e.g., "2024-Q1")
- **Type**: Required (Annual, Quarterly, Monthly, Custom)
- **Value**: Required, must be numeric
- **Item**: Required

### Group
- **Name**: Required, max 100 chars

## Try it Out
[Mini Data - Data Capture & Reporting Application](https://mini-data.vercel.app/)

<!-- ## 🔄 Future Enhancements

- Backend API integration
- User authentication
- Multi-user support
- Data import functionality
- Advanced filtering and sorting
- Charts and visualizations
- Bulk operations
- Version history -->


