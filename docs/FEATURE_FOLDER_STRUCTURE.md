# Feature Folder Structure

## Standard Feature Architecture

```
features/[FeatureName]/
│
├── types/
│   └── [feature].types.ts
│
├── constants/
│   └── [feature].constants.ts
│
├── hooks/
│   ├── [feature].ts
│
├── utils/
│   └── [feature].utils.ts
│
├── components/

└── locales/
    ├── en.json
    └── ar.json
```

---

## Layer Responsibilities

| Layer | Purpose |
|-------|---------|
| `types/` | TypeScript interfaces only |
| `constants/` | Query keys, defaults, enums |
| `hooks/` |  business logic |
| `utils/` | Pure utility functions |
| `components/` | UI presentation only |
| `locales/` | i18n translations |

---

## File Naming Conventions

| File Type | Pattern | Example |
|-----------|---------|---------|
| Types | `[feature].types.ts` ` |
| Constants | `[feature].constants.ts` |
| Business Hook | `use[Feature].ts` |
| Main Component | `[Feature].tsx`  |
---

## Quick Reference

### Types (`types/[feature].types.ts`)
```typescript
export interface Product { ... }
export interface CreateProductInput { ... }
export interface UpdateProductInput { ... }
export interface ProductFilters { ... }
```

### Constants (`constants/[feature].constants.ts`)
```typescript
export const QUERY_KEY = 'products';
export const DEFAULT_VALUES = { ... };
export enum ProductStatus { ... }
```


### Business Hook (`hooks/use[Feature].ts`)
```typescript
export const useProduct = () => {
  // Returns: data, handlers, modal state, loading states
};
```

### Form Hook (`hooks/use[Feature]Form.ts`)
```typescript
export const useProductForm = (mode, entity?, onSuccess?) => {
  // Returns: form, handleSubmit, handleReset, isPending
};
```
