import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Pagination } from "./pagination";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A customizable pagination component with navigation controls, page information display, and flexible page range display options.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    currentPage: {
      description: "The currently active page number",
      control: { type: "number", min: 1 },
    },
    totalPages: {
      description: "Total number of pages available",
      control: { type: "number", min: 1 },
    },
    totalItems: {
      description: "Total number of items across all pages",
      control: { type: "number", min: 0 },
    },
    itemsPerPage: {
      description: "Number of items displayed per page",
      control: { type: "number", min: 1 },
    },
    onPageChange: {
      description: "Callback function called when page changes",
      action: "page changed",
    },
    showInfo: {
      description: "Whether to show page and item count information",
      control: "boolean",
    },
    showFirstLast: {
      description: "Whether to show first and last page buttons",
      control: "boolean",
    },
    maxVisiblePages: {
      description: "Maximum number of page buttons to show",
      control: { type: "number", min: 3, max: 10 },
    },
    className: {
      description: "Additional CSS classes",
      control: "text",
    },
  },
  args: {
    onPageChange: fn(),
    showInfo: true,
    showFirstLast: false,
    maxVisiblePages: 5,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
  },
};

export const MiddlePage: Story = {
  args: {
    currentPage: 5,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
  },
};

export const LastPage: Story = {
  args: {
    currentPage: 10,
    totalPages: 10,
    totalItems: 100,
    itemsPerPage: 10,
  },
};

export const WithFirstLastButtons: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    totalItems: 200,
    itemsPerPage: 10,
    showFirstLast: true,
  },
};

export const CompactView: Story = {
  args: {
    currentPage: 3,
    totalPages: 15,
    totalItems: 150,
    itemsPerPage: 10,
    maxVisiblePages: 3,
  },
};

export const ExtendedView: Story = {
  args: {
    currentPage: 5,
    totalPages: 25,
    totalItems: 250,
    itemsPerPage: 10,
    maxVisiblePages: 7,
    showFirstLast: true,
  },
};

export const WithoutInfo: Story = {
  args: {
    currentPage: 3,
    totalPages: 8,
    totalItems: 80,
    itemsPerPage: 10,
    showInfo: false,
  },
};

export const LargeDataset: Story = {
  args: {
    currentPage: 15,
    totalPages: 50,
    totalItems: 1000,
    itemsPerPage: 20,
    showFirstLast: true,
    maxVisiblePages: 5,
  },
};

export const SmallDataset: Story = {
  args: {
    currentPage: 2,
    totalPages: 3,
    totalItems: 25,
    itemsPerPage: 10,
  },
};

export const SinglePage: Story = {
  args: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 5,
    itemsPerPage: 10,
  },
};

export const TwoPages: Story = {
  args: {
    currentPage: 1,
    totalPages: 2,
    totalItems: 15,
    itemsPerPage: 10,
  },
};

export const CustomItemsPerPage: Story = {
  args: {
    currentPage: 3,
    totalPages: 20,
    totalItems: 400,
    itemsPerPage: 20,
    showFirstLast: true,
  },
};

export const VeryLargeDataset: Story = {
  args: {
    currentPage: 100,
    totalPages: 500,
    totalItems: 50000,
    itemsPerPage: 100,
    showFirstLast: true,
    maxVisiblePages: 5,
  },
};

export const EdgeCaseFirstPage: Story = {
  args: {
    currentPage: 1,
    totalPages: 25,
    totalItems: 250,
    itemsPerPage: 10,
    showFirstLast: true,
    maxVisiblePages: 5,
  },
};

export const EdgeCaseLastPage: Story = {
  args: {
    currentPage: 25,
    totalPages: 25,
    totalItems: 250,
    itemsPerPage: 10,
    showFirstLast: true,
    maxVisiblePages: 5,
  },
};

export const Interactive: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    totalItems: 200,
    itemsPerPage: 10,
    showFirstLast: true,
    maxVisiblePages: 5,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Try interacting with this pagination - click different page numbers, use the arrow buttons, and test the first/last page buttons.",
      },
    },
  },
};

export const StarWarsTheme: Story = {
  args: {
    currentPage: 7,
    totalPages: 15,
    totalItems: 150,
    itemsPerPage: 10,
    showFirstLast: true,
    maxVisiblePages: 5,
    className: "bg-slate-800 p-4 rounded-lg",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pagination component styled with the Star Wars theme, showing the yellow accent colors and dark background.",
      },
    },
  },
};
