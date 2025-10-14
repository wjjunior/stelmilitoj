import type { Meta, StoryObj } from "@storybook/react";
import { PieChart, type PieDatum } from "./pie-chart";

const sampleData: PieDatum[] = [
  { name: "Tatooine", value: 200000 },
  { name: "Alderaan", value: 2000000000 },
  { name: "Hoth", value: 1000000 },
  { name: "Dagobah", value: 500000 },
  { name: "Endor", value: 30000000 },
];

const climateData: PieDatum[] = [
  { name: "Arid", value: 15 },
  { name: "Temperate", value: 25 },
  { name: "Frozen", value: 8 },
  { name: "Murky", value: 5 },
  { name: "Tropical", value: 12 },
  { name: "Desert", value: 18 },
  { name: "Arctic", value: 7 },
  { name: "Jungle", value: 20 },
];

const terrainData: PieDatum[] = [
  { name: "Desert", value: 12 },
  { name: "Grasslands", value: 8 },
  { name: "Mountains", value: 15 },
  { name: "Forests", value: 22 },
  { name: "Oceans", value: 18 },
  { name: "Tundra", value: 6 },
  { name: "Swamps", value: 4 },
  { name: "Volcanic", value: 9 },
  { name: "Crystalline", value: 3 },
  { name: "Gas Giant", value: 2 },
  { name: "Urban", value: 7 },
];

const smallDataset: PieDatum[] = [
  { name: "Coruscant", value: 1000000000000 },
  { name: "Naboo", value: 4500000000 },
];

const largeDataset: PieDatum[] = [
  { name: "Tatooine", value: 200000 },
  { name: "Alderaan", value: 2000000000 },
  { name: "Hoth", value: 1000000 },
  { name: "Dagobah", value: 500000 },
  { name: "Endor", value: 30000000 },
  { name: "Bespin", value: 6000000 },
  { name: "Coruscant", value: 1000000000000 },
  { name: "Naboo", value: 4500000000 },
  { name: "Kashyyyk", value: 45000000 },
  { name: "Utapau", value: 95000000 },
  { name: "Mustafar", value: 20000 },
  { name: "Geonosis", value: 100000000000 },
  { name: "Kamino", value: 1000000000 },
  { name: "Felucia", value: 8500000 },
  { name: "Mygeeto", value: 19000000000 },
];

const customColors = [
  "#ff6b6b",
  "#4ecdc4",
  "#45b7d1",
  "#96ceb4",
  "#ffeaa7",
  "#dda0dd",
  "#98d8c8",
  "#f7dc6f",
];

const meta: Meta<typeof PieChart> = {
  title: "Components/Charts/PieChart",
  component: PieChart,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A responsive pie chart component built with Recharts. Displays data as proportional segments with customizable colors, custom tooltips with background, optional title, and includes a legend. Optimized for mobile-first design.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    data: {
      description: "Array of data objects with name and value properties",
      control: "object",
    },
    colors: {
      description: "Array of hex color codes for chart segments",
      control: "object",
    },
    className: {
      description: "Additional CSS classes for styling",
      control: "text",
    },
    showLegend: {
      description: "Whether to display the legend on the right side",
      control: "boolean",
    },
    title: {
      description: "Title displayed inside the chart background area",
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: sampleData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Basic pie chart showing planet populations with default colors.",
      },
    },
  },
};

export const ClimateDistribution: Story = {
  args: {
    data: climateData,
    colors: [
      "#f59e0b",
      "#3b82f6",
      "#10b981",
      "#ef4444",
      "#8b5cf6",
      "#eab308",
      "#06b6d4",
      "#f97316",
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart showing the distribution of different climate types across planets.",
      },
    },
  },
};

export const TerrainTypes: Story = {
  args: {
    data: terrainData,
  },
  parameters: {
    docs: {
      description: {
        story: "Pie chart displaying various terrain types found on planets.",
      },
    },
  },
};

export const CustomColors: Story = {
  args: {
    data: sampleData,
    colors: customColors,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with custom color palette for a unique visual appearance.",
      },
    },
  },
};

export const SmallDataset: Story = {
  args: {
    data: smallDataset,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with only two data points, creating a simple comparison.",
      },
    },
  },
};

export const LargeDataset: Story = {
  args: {
    data: largeDataset,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with many data points, demonstrating how the component handles larger datasets.",
      },
    },
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with no data, showing how the component handles empty states.",
      },
    },
  },
};

export const SingleValue: Story = {
  args: {
    data: [{ name: "Coruscant", value: 1000000000000 }],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with a single data point, displaying as a complete circle.",
      },
    },
  },
};

export const WithCustomStyling: Story = {
  args: {
    data: sampleData,
    className: "border border-gray-700 rounded-lg p-4 bg-gray-900",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with custom styling applied through the className prop.",
      },
    },
  },
};

export const MonochromeTheme: Story = {
  args: {
    data: climateData,
    colors: [
      "#6b7280",
      "#9ca3af",
      "#d1d5db",
      "#e5e7eb",
      "#f3f4f6",
      "#f9fafb",
      "#ffffff",
      "#374151",
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart using a monochrome color scheme for a more subtle appearance.",
      },
    },
  },
};

export const WithoutLegend: Story = {
  args: {
    data: sampleData,
    showLegend: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart without the legend, giving more space to the chart itself.",
      },
    },
  },
};

export const CompactView: Story = {
  args: {
    data: climateData,
    showLegend: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Compact pie chart without legend, ideal for smaller spaces or when legend information is not needed.",
      },
    },
  },
};

export const WithTitle: Story = {
  args: {
    data: sampleData,
    title: "Planet Population Distribution",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pie chart with a title displayed inside the chart background area.",
      },
    },
  },
};

export const Interactive: Story = {
  args: {
    data: sampleData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive pie chart - hover over segments to see detailed tooltips with background and values.",
      },
    },
  },
};
