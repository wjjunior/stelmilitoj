import { useTranslation } from "react-i18next";
import { Ruler, Weight } from "lucide-react";

interface MetricsCardProps {
  averageMass?: number;
  averageHeight?: number;
  loading?: boolean;
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  unit: string;
}

const MetricCard = ({ icon, label, value, unit }: MetricCardProps) => (
  <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-200">
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
          <div className="text-gray-900">{icon}</div>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-400 mb-1">{label}</p>
        <p className="text-2xl font-bold text-white mb-1">{value}</p>
        <p className="text-sm text-gray-500">{unit}</p>
      </div>
    </div>
  </div>
);

export const MetricsCard = ({
  averageMass,
  averageHeight,
  loading = false,
}: MetricsCardProps) => {
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700"
          >
            <div className="flex items-center justify-center py-8">
              <div className="sw-loading-spinner"></div>
              <span className="ml-2 text-gray-400">{t("app.loading")}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <MetricCard
        icon={<Ruler className="w-6 h-6" />}
        label={t("residents.averageHeight")}
        value={averageHeight ? averageHeight.toFixed(1) : t("planets.unknown")}
        unit={averageHeight ? "cm" : ""}
      />
      <MetricCard
        icon={<Weight className="w-6 h-6" />}
        label={t("residents.averageMass")}
        value={averageMass ? averageMass.toFixed(1) : t("planets.unknown")}
        unit={averageMass ? "kg" : ""}
      />
    </div>
  );
};
