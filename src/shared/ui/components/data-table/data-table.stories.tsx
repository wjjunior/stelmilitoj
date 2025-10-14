import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { DataTable } from "./data-table";
import type { TableColumn, TableFilter } from "./types";

interface Planet {
  id: string;
  name: string;
  climate: string;
  terrain: string;
  population: string;
  diameter: string;
  gravity: string;
  surfaceWater: string;
  orbitalPeriod: string;
  rotationPeriod: string;
  residents: string[];
  films: string[];
  created: string;
  edited: string;
  url: string;
}

const samplePlanets: Planet[] = [
  {
    id: "1",
    name: "Tatooine",
    climate: "arid",
    terrain: "desert",
    population: "200000",
    diameter: "10465",
    gravity: "1 standard",
    surfaceWater: "1",
    orbitalPeriod: "304",
    rotationPeriod: "23",
    residents: ["https://swapi.dev/api/people/1/"],
    films: ["https://swapi.dev/api/films/1/"],
    created: "2014-12-09T13:50:49.641000Z",
    edited: "2014-12-20T20:58:18.411000Z",
    url: "https://swapi.dev/api/planets/1/",
  },
  {
    id: "2",
    name: "Alderaan",
    climate: "temperate",
    terrain: "grasslands, mountains",
    population: "2000000000",
    diameter: "12500",
    gravity: "1 standard",
    surfaceWater: "40",
    orbitalPeriod: "364",
    rotationPeriod: "24",
    residents: ["https://swapi.dev/api/people/5/"],
    films: ["https://swapi.dev/api/films/1/", "https://swapi.dev/api/films/6/"],
    created: "2014-12-10T11:35:48.479000Z",
    edited: "2014-12-20T20:58:18.420000Z",
    url: "https://swapi.dev/api/planets/2/",
  },
  {
    id: "3",
    name: "Yavin IV",
    climate: "temperate, tropical",
    terrain: "jungle, rainforests",
    population: "1000",
    diameter: "10200",
    gravity: "1 standard",
    surfaceWater: "8",
    orbitalPeriod: "4818",
    rotationPeriod: "24",
    residents: [],
    films: ["https://swapi.dev/api/films/1/"],
    created: "2014-12-10T11:37:19.144000Z",
    edited: "2014-12-20T20:58:18.421000Z",
    url: "https://swapi.dev/api/planets/3/",
  },
  {
    id: "4",
    name: "Hoth",
    climate: "frozen",
    terrain: "tundra, ice caves, mountain ranges",
    population: "unknown",
    diameter: "7200",
    gravity: "1.1 standard",
    surfaceWater: "100",
    orbitalPeriod: "549",
    rotationPeriod: "23",
    residents: [],
    films: ["https://swapi.dev/api/films/2/"],
    created: "2014-12-10T11:39:13.934000Z",
    edited: "2014-12-20T20:58:18.423000Z",
    url: "https://swapi.dev/api/planets/4/",
  },
  {
    id: "5",
    name: "Dagobah",
    climate: "murky",
    terrain: "swamp, jungles",
    population: "unknown",
    diameter: "8900",
    gravity: "N/A",
    surfaceWater: "8",
    orbitalPeriod: "341",
    rotationPeriod: "23",
    residents: [],
    films: ["https://swapi.dev/api/films/2/", "https://swapi.dev/api/films/3/"],
    created: "2014-12-10T11:42:22.590000Z",
    edited: "2014-12-20T20:58:18.425000Z",
    url: "https://swapi.dev/api/planets/5/",
  },
];

const columns: TableColumn<Planet>[] = [
  {
    key: "name",
    label: "Name",
    sortable: true,
    render: (value: unknown) => (
      <span className="font-semibold text-yellow-400">{value as string}</span>
    ),
  },
  {
    key: "climate",
    label: "Climate",
    sortable: true,
  },
  {
    key: "terrain",
    label: "Terrain",
    sortable: true,
  },
  {
    key: "population",
    label: "Population",
    sortable: true,
    render: (value: unknown) => (
      <span
        className={
          (value as string) === "unknown" ? "text-gray-400" : "text-green-400"
        }
      >
        {(value as string) === "unknown"
          ? "Unknown"
          : parseInt(value as string).toLocaleString()}
      </span>
    ),
  },
  {
    key: "diameter",
    label: "Diameter (km)",
    sortable: true,
    render: (value: unknown) => (
      <span className="text-blue-400">
        {parseInt(value as string).toLocaleString()}
      </span>
    ),
  },
  {
    key: "residents",
    label: "Residents",
    sortable: false,
    render: (value: unknown) => (
      <span className="text-purple-400">
        {(value as string[]).length} resident
        {(value as string[]).length !== 1 ? "s" : ""}
      </span>
    ),
  },
];

const filters: TableFilter<Planet>[] = [
  {
    key: "climate",
    label: "Climate",
    type: "multi-select",
    options: [
      { value: "arid", label: "Arid" },
      { value: "temperate", label: "Temperate" },
      { value: "frozen", label: "Frozen" },
      { value: "murky", label: "Murky" },
    ],
    searchPlaceholder: "Search climates...",
  },
  {
    key: "population",
    label: "Population",
    type: "text",
    placeholder: "Search population...",
  },
];

const meta: Meta<typeof DataTable<Planet>> = {
  title: "Components/DataTable",
  component: DataTable,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A comprehensive data table component with sorting, filtering, pagination, and customizable columns.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    data: {
      description: "Array of data objects to display",
      control: "object",
    },
    columns: {
      description: "Configuration for table columns",
      control: "object",
    },
    filters: {
      description: "Configuration for table filters",
      control: "object",
    },
    onSort: {
      description: "Callback function called when sorting changes",
      action: "sort changed",
    },
    onFilter: {
      description: "Callback function called when filters change",
      action: "filter changed",
    },
    onRowClick: {
      description: "Callback function called when a row is clicked",
      action: "row clicked",
    },
    pagination: {
      description: "Pagination configuration",
      control: "object",
    },
    loading: {
      description: "Whether the table is in loading state",
      control: "boolean",
    },
    error: {
      description: "Error message to display",
      control: "text",
    },
    emptyMessage: {
      description: "Message to display when no data",
      control: "text",
    },
    className: {
      description: "Additional CSS classes",
      control: "text",
    },
    title: {
      description: "Title of the data table",
      control: "text",
    },
  },
  args: {
    onSort: fn(),
    onFilter: fn(),
    onRowClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: samplePlanets,
    columns,
    title: "Planets Database",
  },
};

export const WithFilters: Story = {
  args: {
    data: samplePlanets,
    columns,
    filters,
    title: "Planets with Filters",
  },
};

export const WithPagination: Story = {
  args: {
    data: [
      ...samplePlanets,
      {
        id: "6",
        name: "Bespin",
        climate: "temperate",
        terrain: "gas giant",
        population: "6000000",
        diameter: "118000",
        gravity: "1.5 (surface), 1 standard (Cloud City)",
        surfaceWater: "0",
        orbitalPeriod: "5110",
        rotationPeriod: "12",
        residents: [],
        films: ["https://swapi.dev/api/films/2/"],
        created: "2014-12-10T11:43:55.240000Z",
        edited: "2014-12-20T20:58:18.427000Z",
        url: "https://swapi.dev/api/planets/6/",
      },
      {
        id: "7",
        name: "Endor",
        climate: "temperate",
        terrain: "forests, mountains, lakes",
        population: "30000000",
        diameter: "4900",
        gravity: "0.85 standard",
        surfaceWater: "8",
        orbitalPeriod: "402",
        rotationPeriod: "18",
        residents: [],
        films: ["https://swapi.dev/api/films/3/"],
        created: "2014-12-10T11:50:29.349000Z",
        edited: "2014-12-20T20:58:18.429000Z",
        url: "https://swapi.dev/api/planets/7/",
      },
    ],
    columns,
    filters,
    pagination: {
      currentPage: 1,
      totalPages: 2,
      totalItems: 7,
      itemsPerPage: 5,
      onPageChange: fn(),
      showInfo: true,
      showFirstLast: true,
      maxVisiblePages: 5,
    },
    title: "Paginated Planets",
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
    title: "Loading Planets...",
  },
};

export const Error: Story = {
  args: {
    data: [],
    columns,
    error: "Failed to load planets data",
    title: "Error Loading Data",
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    filters,
    emptyMessage: "No planets found matching your criteria",
    title: "No Data Available",
  },
};

export const Interactive: Story = {
  args: {
    data: samplePlanets,
    columns,
    filters,
    title: "Interactive Planets Table",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Try interacting with this table - click column headers to sort, use filters to search, and click on rows to see the onRowClick action.",
      },
    },
  },
};

export const CustomRowStyling: Story = {
  args: {
    data: samplePlanets,
    columns,
    rowClassName: (item: Planet) => {
      if (item.population === "unknown") return "bg-gray-800";
      if (parseInt(item.population) > 1000000000) return "bg-green-900/20";
      return "";
    },
    title: "Custom Row Styling",
  },
};
