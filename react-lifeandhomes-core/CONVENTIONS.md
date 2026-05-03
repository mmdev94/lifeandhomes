General conventions for the project:
- If conditional logic is too complicated, use `ts-patterns` to simplify it (use match/P.when patterns).

General rules:
- Don't edit files in the `src/gen` directory.
- Don't modify the src/components/ui directly unless necessary. we should keep it as close to its original state as possible so when Catalyst release new ones we can copy/paste them.
- API logic inside `.page.tsx` components only
- `.page.tsx` components go inside pages/ directory
- Feature specific components go inside their feature, e.g., `properties/` they usually match the database table in name
- `blocks/` are global components, but you can add what you'd put on `ui/` as well
- All API calls happen using kubb generated files, except authentication calls
- Features/ components are dumb. any data they need it's passed as a prop. they should be able to be testable without setting up an API.
- No barrel files
- Always use the `@/` path for imports

## Component Naming Conventions (Updated from commit 49d6994)
- Use specific UI component names instead of generic ones:
  - `[feature].table.tsx` for table/list views (not `[feature].list.tsx`)
  - `[feature].form.tsx` for form components
  - `[feature].detail.tsx` for single item views
- Separate mobile and desktop implementations when needed (e.g., TableMobile, TableDesktop)

## Data Transformation Pattern
- Extract data formatting logic into custom hooks:
  - Create `[feature].hooks.ts` for feature-specific hooks
  - Use `useFormatTableItems` or similar for data transformation
  - Apply `useMemo` for performance optimization
  - Document hooks with comprehensive JSDoc comments
- Data flow: API Response → formatItem (utils) → useFormatItems (hook) → Component

## Mock Data Pattern
- Create `[feature].mock.ts` files for component development
- Use actual API types from `/src/gen/` for type safety
- Keep mock data close to the feature components

## Styling Best Practices
- Extract repeated Tailwind classes into variables:
  ```typescript
  const tableClasses = {
    header: "text-left text-sm font-semibold text-gray-900",
    cell: "whitespace-nowrap px-3 py-4 text-sm text-gray-500"
  }
  ```
- Use `cx()` utility for conditional classes
- Comment style variables to explain their purpose
- Reduce class duplication for better maintainability

## Context Pattern
- Split context logic into separate files:
  - `[context].ts` - Context definition, types, and exports
  - `[context]-provider.tsx` - Implementation with hooks and logic
- Keep context definitions minimal and focused

## TypeScript & Component Architecture
- **Comprehensive Type Definitions**: All features should have complete type definitions in `[feature].types.ts`
- **Hook Documentation**: Document all custom hooks with JSDoc including:
  - Purpose and functionality
  - Input parameters
  - Return values
  - Performance optimizations used
- **Component Separation**: Create distinct components for different viewports when needed:
  - Desktop components (default)
  - Mobile components (suffix with Mobile, e.g., TableMobile)
  - Use responsive logic in parent component to render appropriate version
- **Performance Optimization**: Use React optimization hooks appropriately:
  - `useMemo` for expensive calculations
  - `useCallback` for stable function references
  - Document why optimization is needed in comments


### Feature composition example:

`listing-information.tsx` shouldn't go in `blocks/` because you won't use it outside of a feature, instead we have:

`properties.detail.tsx` -- shows a single property, and will display the information. we don't need another component for this.

`properties.table.tsx` -- will show the table/list of properties (updated from .list.tsx).

`properties.hooks.ts` -- contains custom hooks like `useFormatTableItems` for data transformation.

`properties.mock.ts` -- contains mock data for development and testing.

`properties.types.ts` -- contains all type definitions for the properties feature.

These patterns are global.

The api always has an endpoint for a list of items, the UI as well, it shows a table.

The api always has an endpoint for a single item, the UI as well, the page when you click an item on the table.
