import type { Meta, StoryObj } from "@storybook/react";
import { MetricsCard } from "./metrics-card";

const meta: Meta<typeof MetricsCard> = {
  title: "Components/MetricsCard",
  component: MetricsCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A metrics card component that displays average height and mass data for residents with a clean, modern design featuring icons and proper visual hierarchy.",
      },
    },
  },
  argTypes: {
    averageHeight: {
      control: { type: "number" },
      description: "The average height value to display",
    },
    averageMass: {
      control: { type: "number" },
      description: "The average mass value to display",
    },
    loading: {
      control: { type: "boolean" },
      description: "Shows loading state when true",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    averageHeight: 175.5,
    averageMass: 72.3,
    loading: false,
  },
};

export const WithPartialData: Story = {
  args: {
    averageHeight: 180.2,
    averageMass: undefined,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows how the component handles missing data for one metric.",
      },
    },
  },
};

export const NoData: Story = {
  args: {
    averageHeight: undefined,
    averageMass: undefined,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows the component when no data is available for either metric.",
      },
    },
  },
};

export const Loading: Story = {
  args: {
    averageHeight: undefined,
    averageMass: undefined,
    loading: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the loading state with skeleton cards.",
      },
    },
  },
};

export const HighValues: Story = {
  args: {
    averageHeight: 250.8,
    averageMass: 150.7,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the component with higher values to test formatting.",
      },
    },
  },
};

export const LowValues: Story = {
  args: {
    averageHeight: 95.3,
    averageMass: 45.2,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the component with lower values to test formatting.",
      },
    },
  },
};

export const DecimalValues: Story = {
  args: {
    averageHeight: 175.123456,
    averageMass: 72.987654,
    loading: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows how decimal values are formatted to one decimal place.",
      },
    },
  },
};
