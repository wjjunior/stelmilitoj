import {
  ResponsiveContainer,
  BarChart as RCBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

export interface BarDatum {
  name: string;
  value: number;
}

export interface BarChartProps {
  data: BarDatum[];
  colors?: string[];
  className?: string;
  xLabel?: string;
  yLabel?: string;
  showLegend?: boolean;
  showXAxisLabels?: boolean;
}

export const BarChart = ({
  data,
  colors = [
    "#f59e0b",
    "#3b82f6",
    "#10b981",
    "#ef4444",
    "#8b5cf6",
    "#eab308",
    "#06b6d4",
  ],
  className = "",
  showLegend = true,
  showXAxisLabels = true,
}: BarChartProps) => {
  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value: number | string }>;
    label?: string;
  }) => {
    if (!active || !payload || payload.length === 0) return null;
    return (
      <div className="bg-gray-800 border border-gray-700 px-3 py-2 rounded text-white text-sm shadow-lg">
        <div className="font-semibold mb-1">{label}</div>
        <div>{payload[0].value}</div>
      </div>
    );
  };

  return (
    <div
      className={`w-full h-64 flex items-center ${
        showLegend ? "gap-6" : ""
      } ${className}`}
    >
      <div className="flex-1 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <RCBarChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="name"
              stroke={showXAxisLabels ? "#9CA3AF" : "transparent"}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={showXAxisLabels ? 50 : 0}
              tick={showXAxisLabels}
            />
            <YAxis stroke="#9CA3AF" />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" name="Value">
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Bar>
          </RCBarChart>
        </ResponsiveContainer>
      </div>
      {showLegend && (
        <ul className="w-48 space-y-2">
          {data.map((d, index) => (
            <li key={d.name} className="flex items-center gap-2 text-gray-200">
              <span
                className={`inline-block w-3 h-3 rounded-sm ${
                  [
                    "bg-amber-500",
                    "bg-blue-500",
                    "bg-emerald-500",
                    "bg-red-500",
                    "bg-violet-500",
                    "bg-yellow-500",
                    "bg-cyan-500",
                  ][index % 7]
                }`}
              />
              <span className="truncate" title={`${d.name}: ${d.value}`}>
                {d.name}: {d.value}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
