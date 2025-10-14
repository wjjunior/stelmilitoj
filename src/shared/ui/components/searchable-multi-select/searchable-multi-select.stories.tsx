import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import {
  SearchableMultiSelect,
  type SearchableMultiSelectOption,
} from "./searchable-multi-select";

const meta: Meta<typeof SearchableMultiSelect> = {
  title: "Components/SearchableMultiSelect",
  component: SearchableMultiSelect,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A searchable multi-select dropdown component with customizable options and search functionality.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    options: {
      description: "Array of options to display in the dropdown",
      control: "object",
    },
    selectedValues: {
      description: "Array of currently selected option values",
      control: "object",
    },
    onSelectionChange: {
      description: "Callback function called when selection changes",
      action: "selection changed",
    },
    placeholder: {
      description: "Placeholder text for the search input",
      control: "text",
    },
    searchPlaceholder: {
      description: "Placeholder text for the search input",
      control: "text",
    },
    className: {
      description: "Additional CSS classes",
      control: "text",
    },
    title: {
      description: "Title displayed on the component button",
      control: "text",
    },
  },
  args: {
    onSelectionChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions: SearchableMultiSelectOption[] = [
  { value: "tatooine", label: "Tatooine" },
  { value: "alderaan", label: "Alderaan" },
  { value: "yavin-iv", label: "Yavin IV" },
  { value: "hoth", label: "Hoth" },
  { value: "dagobah", label: "Dagobah" },
  { value: "bespin", label: "Bespin" },
  { value: "endor", label: "Endor" },
  { value: "naboo", label: "Naboo" },
  { value: "coruscant", label: "Coruscant" },
  { value: "kamino", label: "Kamino" },
];

export const Default: Story = {
  args: {
    options: defaultOptions,
    selectedValues: [],
    title: "Select Planets",
    searchPlaceholder: "Search planets...",
  },
};

export const WithSelections: Story = {
  args: {
    options: defaultOptions,
    selectedValues: ["tatooine", "hoth", "naboo"],
    title: "Selected Planets",
    searchPlaceholder: "Search planets...",
  },
};

export const ManyOptions: Story = {
  args: {
    options: [
      ...defaultOptions,
      { value: "geonosis", label: "Geonosis" },
      { value: "utapau", label: "Utapau" },
      { value: "mustafar", label: "Mustafar" },
      { value: "kashyyyk", label: "Kashyyyk" },
      { value: "polis-massa", label: "Polis Massa" },
      { value: "mygeeto", label: "Mygeeto" },
      { value: "felucia", label: "Felucia" },
      { value: "cato-neimoidia", label: "Cato Neimoidia" },
      { value: "saleucami", label: "Saleucami" },
      { value: "stewjon", label: "Stewjon" },
      { value: "eriadu", label: "Eriadu" },
      { value: "corellia", label: "Corellia" },
      { value: "rodia", label: "Rodia" },
      { value: "nal-hutta", label: "Nal Hutta" },
      { value: "dantooine", label: "Dantooine" },
    ],
    selectedValues: ["tatooine", "coruscant", "kashyyyk"],
    title: "All Planets",
    searchPlaceholder: "Search planets...",
  },
};

export const CustomTitle: Story = {
  args: {
    options: defaultOptions,
    selectedValues: [],
    title: "Choose Your Destination",
    searchPlaceholder: "Search destinations...",
  },
};

export const AllSelected: Story = {
  args: {
    options: defaultOptions,
    selectedValues: defaultOptions.map((option) => option.value),
    title: "All Planets Selected",
    searchPlaceholder: "Search planets...",
  },
};

export const EmptyOptions: Story = {
  args: {
    options: [],
    selectedValues: [],
    title: "No Options",
    searchPlaceholder: "Search...",
  },
};

export const Interactive: Story = {
  args: {
    options: defaultOptions,
    selectedValues: [],
    title: "Interactive Example",
    searchPlaceholder: "Try searching for a planet...",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Try interacting with this component - search for planets, select/deselect options, and see the selection count update.",
      },
    },
  },
};
