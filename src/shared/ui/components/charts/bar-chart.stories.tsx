import type { Meta, StoryObj } from "@storybook/react";
import { BarChart, type BarDatum } from "./bar-chart";

const sampleData: BarDatum[] = [
  { name: "Tatooine", value: 200000 },
  { name: "Alderaan", value: 2000000000 },
  { name: "Hoth", value: 1000000 },
  { name: "Dagobah", value: 500000 },
  { name: "Endor", value: 30000000 },
];

const climateData: BarDatum[] = [
  { name: "Arid", value: 15 },
  { name: "Temperate", value: 25 },
  { name: "Frozen", value: 8 },
  { name: "Murky", value: 5 },
  { name: "Tropical", value: 12 },
  { name: "Desert", value: 18 },
  { name: "Arctic", value: 7 },
  { name: "Jungle", value: 20 },
];

const terrainData: BarDatum[] = [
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

const longNamesData: BarDatum[] = [
  { name: "Coruscant Galactic City", value: 1000000000000 },
  { name: "Naboo Theed Palace", value: 4500000000 },
  { name: "Kashyyyk Wookiee Tree City", value: 45000000 },
  { name: "Utapau Sinkhole City", value: 95000000 },
  { name: "Mustafar Mining Facility", value: 20000 },
  { name: "Geonosis Droid Factory", value: 100000000000 },
  { name: "Kamino Tipoca City", value: 1000000000 },
  { name: "Felucia Jungle Outpost", value: 8500000 },
  { name: "Mygeeto Crystal City", value: 19000000000 },
];

const smallValuesData: BarDatum[] = [
  { name: "A", value: 1 },
  { name: "B", value: 2 },
  { name: "C", value: 3 },
  { name: "D", value: 4 },
  { name: "E", value: 5 },
];

const largeValuesData: BarDatum[] = [
  { name: "Coruscant", value: 1000000000000 },
  { name: "Geonosis", value: 100000000000 },
  { name: "Kamino", value: 1000000000 },
  { name: "Mygeeto", value: 19000000000 },
  { name: "Naboo", value: 4500000000 },
  { name: "Utapau", value: 95000000 },
  { name: "Kashyyyk", value: 45000000 },
  { name: "Felucia", value: 8500000 },
  { name: "Endor", value: 30000000 },
  { name: "Bespin", value: 6000000 },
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

const meta: Meta<typeof BarChart> = {
  title: "Components/Charts/BarChart",
  component: BarChart,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A responsive bar chart component built with Recharts. Displays data as horizontal bars with customizable colors, tooltips, and includes a legend.",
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
      description: "Array of hex color codes for chart bars",
      control: "object",
    },
    className: {
      description: "Additional CSS classes for styling",
      control: "text",
    },
    xLabel: {
      description: "Label for the X-axis",
      control: "text",
    },
    yLabel: {
      description: "Label for the Y-axis",
      control: "text",
    },
    showLegend: {
      description: "Whether to display the legend on the right side",
      control: "boolean",
    },
    showXAxisLabels: {
      description: "Whether to display labels on the X-axis below the bars",
      control: "boolean",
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
          "Basic bar chart showing planet populations with default colors and styling.",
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
          "Bar chart showing the distribution of different climate types across planets.",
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
        story: "Bar chart displaying various terrain types found on planets.",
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
          "Bar chart with custom color palette for a unique visual appearance.",
      },
    },
  },
};

export const LongNames: Story = {
  args: {
    data: longNamesData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bar chart with longer planet names, demonstrating how labels are handled with text rotation.",
      },
    },
  },
};

export const SmallValues: Story = {
  args: {
    data: smallValuesData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bar chart with small numeric values, showing how the chart scales for lower ranges.",
      },
    },
  },
};

export const LargeValues: Story = {
  args: {
    data: largeValuesData,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bar chart with very large population values, demonstrating scaling for high-value data.",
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
          "Bar chart with no data, showing how the component handles empty states.",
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
          "Bar chart with a single data point, displaying as a single bar.",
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
          "Bar chart with custom styling applied through the className prop.",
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
          "Bar chart using a monochrome color scheme for a more subtle appearance.",
      },
    },
  },
};

export const WithLabels: Story = {
  args: {
    data: sampleData,
    xLabel: "Planet Name",
    yLabel: "Population",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bar chart with custom axis labels for better context and understanding.",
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
          "Interactive bar chart - hover over bars to see detailed tooltips with values.",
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
          "Bar chart without the legend, giving more space to the chart itself.",
      },
    },
  },
};

export const WithoutXAxisLabels: Story = {
  args: {
    data: sampleData,
    showXAxisLabels: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bar chart without X-axis labels below the bars. Tooltips still show the names when hovering.",
      },
    },
  },
};

export const MinimalChart: Story = {
  args: {
    data: sampleData,
    showLegend: false,
    showXAxisLabels: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Minimal bar chart with both legend and X-axis labels hidden for a clean, compact appearance.",
      },
    },
  },
};
