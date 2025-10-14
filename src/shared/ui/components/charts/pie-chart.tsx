import {
  ResponsiveContainer,
  PieChart as RCPieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

export interface PieDatum {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface PieChartProps {
  data: PieDatum[];
  colors?: string[];
  className?: string;
  showLegend?: boolean;
}

export const PieChart = ({
  data,
  colors = ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#8b5cf6"],
  className = "",
  showLegend = true,
}: PieChartProps) => {
  const colorClasses = [
    "bg-amber-500",
    "bg-blue-500",
    "bg-emerald-500",
    "bg-red-500",
    "bg-violet-500",
    "bg-yellow-500",
    "bg-cyan-500",
  ];
  return (
    <div
      className={`w-full h-64 flex items-center ${
        showLegend ? "gap-6" : ""
      } ${className}`}
    >
      <div className="flex-1 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <RCPieChart>
            <Pie
              dataKey="value"
              data={data}
              nameKey="name"
              outerRadius={100}
              innerRadius={50}
              paddingAngle={2}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </RCPieChart>
        </ResponsiveContainer>
      </div>
      {showLegend && (
        <ul className="w-48 space-y-2">
          {data.map((d, index) => (
            <li key={d.name} className="flex items-center gap-2 text-gray-200">
              <span
                className={`inline-block w-3 h-3 rounded-sm ${
                  colorClasses[index % colorClasses.length]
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
