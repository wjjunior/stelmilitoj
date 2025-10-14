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
  title?: string;
}

export const PieChart = ({
  data,
  colors = ["#f59e0b", "#3b82f6", "#10b981", "#ef4444", "#8b5cf6"],
  className = "",
  showLegend = true,
  title,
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

  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number }>;
  }) => {
    if (!active || !payload || payload.length === 0) return null;
    return (
      <div className="bg-gray-800 border border-gray-700 px-3 py-2 rounded text-white text-sm shadow-lg">
        <div className="font-semibold mb-1">{payload[0].name}</div>
        <div>{payload[0].value}</div>
      </div>
    );
  };
  return (
    <div className={`w-full ${className}`}>
      <div className="h-96 bg-gray-800 rounded-lg p-4 relative">
        {title && (
          <h3 className="text-yellow-400 font-bold text-xl mb-4 text-left">
            {title}
          </h3>
        )}
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-6">
          <div className="flex-1 min-w-0">
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RCPieChart>
                  <Pie
                    dataKey="value"
                    data={data}
                    nameKey="name"
                    outerRadius={80}
                    innerRadius={40}
                    paddingAngle={2}
                    cx="50%"
                    cy="50%"
                  >
                    {data.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </RCPieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {showLegend && (
            <div className="w-full lg:w-48 mt-4 lg:mt-0 flex-shrink-0">
              <div className="space-y-2">
                {data.map((d, index) => (
                  <div
                    key={d.name}
                    className="flex items-center gap-2 text-gray-200 text-sm bg-gray-800 rounded p-2"
                  >
                    <span
                      className={`inline-block w-3 h-3 rounded-sm flex-shrink-0 ${
                        colorClasses[index % colorClasses.length]
                      }`}
                    />
                    <span className="truncate" title={`${d.name}: ${d.value}`}>
                      {d.name}: {d.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
