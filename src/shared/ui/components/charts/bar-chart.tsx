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
  title?: string;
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
  title,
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
    <div className={`w-full ${className}`}>
      <div className="h-96 bg-gray-800 rounded-lg p-4 relative">
        {title && (
          <h3 className="text-yellow-400 font-bold text-xl mb-4 text-left">
            {title}
          </h3>
        )}
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RCBarChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 50,
                bottom: 60,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} width={50} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]}>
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
      </div>
    </div>
  );
};
