# Storybook Documentation

This project uses Storybook to document and showcase UI components. Storybook provides an isolated environment for developing and testing components.

## Getting Started

### Running Storybook

To start the Storybook development server:

```bash
yarn storybook
```

This will start Storybook on `http://localhost:6006` with hot reload enabled.

### Building Storybook

To build a static version of Storybook:

```bash
yarn build-storybook
```

The built files will be available in the `storybook-static` directory.

## Available Components

### SearchableMultiSelect

A customizable multi-select dropdown component with search functionality.

### Pagination

A customizable pagination component with navigation controls and flexible display options.

### DataTable

A comprehensive data table component with sorting, filtering, and pagination.

**Features:**

- Search and filter options
- Multi-selection with visual feedback
- Customizable placeholder and title
- Keyboard navigation support
- Click outside to close
- Clear all and apply buttons

**Props:**

- `options`: Array of selectable options
- `selectedValues`: Currently selected option values
- `onSelectionChange`: Callback when selection changes
- `placeholder`: Placeholder text for search input
- `searchPlaceholder`: Search input placeholder
- `className`: Additional CSS classes
- `title`: Component title/button text

**Usage Example:**

```tsx
import { SearchableMultiSelect } from "./components/searchable-multi-select";

const options = [
  { value: "tatooine", label: "Tatooine" },
  { value: "alderaan", label: "Alderaan" },
];

<SearchableMultiSelect
  options={options}
  selectedValues={["tatooine"]}
  onSelectionChange={(values) => console.log(values)}
  title="Select Planets"
  searchPlaceholder="Search planets..."
/>;
```

### DataTable

A comprehensive data table component with sorting, filtering, and pagination.

### Pagination

A customizable pagination component with navigation controls and flexible display options.

**Features:**

- Page navigation with previous/next buttons
- First and last page buttons (optional)
- Configurable maximum visible pages
- Page and item count information
- Responsive design
- Star Wars themed styling
- Accessibility support

**Props:**

- `currentPage`: Currently active page number
- `totalPages`: Total number of pages available
- `totalItems`: Total number of items across all pages
- `itemsPerPage`: Number of items displayed per page
- `onPageChange`: Callback when page changes
- `showInfo`: Whether to show page and item count information
- `showFirstLast`: Whether to show first and last page buttons
- `maxVisiblePages`: Maximum number of page buttons to show
- `className`: Additional CSS classes

**Usage Example:**

```tsx
import { Pagination } from "./components/pagination";

<Pagination
  currentPage={3}
  totalPages={10}
  totalItems={100}
  itemsPerPage={10}
  onPageChange={(page) => setCurrentPage(page)}
  showFirstLast={true}
  showInfo={true}
  maxVisiblePages={5}
/>;
```

### DataTable

A comprehensive data table component with sorting, filtering, and pagination.

**Features:**

- Sortable columns
- Multiple filter types (text, select, multi-select)
- Pagination support
- Loading and error states
- Custom row styling
- Row click handlers
- Responsive design

**Props:**

- `data`: Array of data objects
- `columns`: Column configuration
- `filters`: Filter configuration (optional)
- `onSort`: Sort change callback
- `onFilter`: Filter change callback
- `onRowClick`: Row click callback
- `pagination`: Pagination configuration
- `loading`: Loading state
- `error`: Error message
- `emptyMessage`: Empty state message
- `className`: Additional CSS classes
- `title`: Table title

**Column Configuration:**

```tsx
const columns: TableColumn<Planet>[] = [
  {
    key: "name",
    label: "Name",
    sortable: true,
    render: (value) => <span className="font-bold">{value}</span>,
  },
];
```

**Filter Configuration:**

```tsx
const filters: TableFilter<Planet>[] = [
  {
    key: "climate",
    label: "Climate",
    type: "multi-select",
    options: [
      { value: "arid", label: "Arid" },
      { value: "temperate", label: "Temperate" },
    ],
  },
];
```

## Storybook Features

### Available Addons

- **@storybook/addon-essentials**: Core addons including controls, actions, and docs
- **@storybook/addon-a11y**: Accessibility testing
- **@storybook/addon-vitest**: Testing integration with Vitest
- **@storybook/addon-interactions**: User interaction testing
- **@storybook/addon-docs**: Documentation generation

### Controls Panel

Each component story includes interactive controls that allow you to:

- Modify component props in real-time
- Test different states and configurations
- Experiment with different data sets

### Actions Panel

Component actions are logged in the Actions panel, allowing you to:

- Monitor callback function calls
- Debug event handling
- Verify component behavior

### Accessibility Testing

The a11y addon automatically checks for accessibility issues and displays them in the addon panel.

### Testing

Stories can be used as test cases with the Vitest integration. Run tests with:

```bash
npx vitest --project=storybook
```

## Story Structure

Each component has multiple stories showcasing different states:

1. **Default**: Basic component state
2. **WithSelections/WithFilters**: Component with data
3. **Loading**: Loading state
4. **Error**: Error state
5. **Empty**: Empty state
6. **Interactive**: Interactive example with documentation

## Best Practices

### Writing Stories

1. **Use descriptive story names**: Make it clear what each story demonstrates
2. **Include multiple states**: Show loading, error, empty, and success states
3. **Add documentation**: Use the `parameters.docs.description` to explain the story
4. **Use actions**: Wrap callback functions with `fn()` for better debugging
5. **Provide realistic data**: Use sample data that represents real-world usage

### Component Documentation

1. **Comprehensive argTypes**: Document all props with descriptions and controls
2. **Usage examples**: Include code examples in the component description
3. **Feature highlights**: List key features and capabilities
4. **Interactive examples**: Provide stories that encourage interaction

## File Structure

```
src/
├── shared/ui/components/
│   ├── searchable-multi-select/
│   │   ├── searchable-multi-select.tsx
│   │   ├── searchable-multi-select.stories.tsx
│   │   ├── searchable-multi-select.module.scss
│   │   └── index.ts
│   ├── data-table/
│   │   ├── data-table.tsx
│   │   ├── data-table.stories.tsx
│   │   ├── types.ts
│   │   └── index.ts
│   └── pagination/
│       ├── pagination.tsx
│       ├── pagination.stories.tsx
│       └── index.ts
└── index.scss
```

## Development Workflow

1. **Develop component**: Create or modify components in isolation
2. **Write stories**: Add stories for different states and use cases
3. **Test interactions**: Use Storybook to test component behavior
4. **Document usage**: Add comprehensive documentation
5. **Accessibility check**: Use a11y addon to ensure accessibility
6. **Test integration**: Use Vitest to run automated tests

## Troubleshooting

### Common Issues

1. **Import errors**: Ensure all dependencies are properly imported
2. **Styling issues**: Check that CSS imports are correct in preview.ts
3. **Type errors**: Verify TypeScript types are properly defined
4. **Build errors**: Check for missing dependencies or configuration issues

### Getting Help

- Check the [Storybook documentation](https://storybook.js.org/docs)
- Review existing stories for patterns and examples
- Use the Storybook community Discord for support

## Contributing

When adding new components:

1. Create the component in the appropriate directory
2. Write comprehensive stories covering all states
3. Add proper TypeScript types
4. Include accessibility considerations
5. Update this documentation
