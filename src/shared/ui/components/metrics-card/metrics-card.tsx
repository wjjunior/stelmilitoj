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
  <div className="bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-200">
    <div className="flex items-start gap-3 sm:gap-4">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 rounded-full flex items-center justify-center">
          <div className="text-gray-900 scale-75 sm:scale-100">{icon}</div>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs sm:text-sm font-medium text-gray-400 mb-1">
          {label}
        </p>
        <p className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1">
          {value}
        </p>
        <p className="text-xs sm:text-sm text-gray-500">{unit}</p>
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-700"
          >
            <div className="flex items-center justify-center py-6 sm:py-8">
              <div className="sw-loading-spinner"></div>
              <span className="ml-2 text-gray-400 text-sm sm:text-base">
                {t("app.loading")}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
      data-testid="metrics-card"
    >
      <MetricCard
        icon={<Ruler className="w-5 h-5 sm:w-6 sm:h-6" />}
        label={t("residents.averageHeight")}
        value={averageHeight ? averageHeight.toFixed(1) : t("planets.unknown")}
        unit={averageHeight ? "cm" : ""}
      />
      <MetricCard
        icon={<Weight className="w-5 h-5 sm:w-6 sm:h-6" />}
        label={t("residents.averageMass")}
        value={averageMass ? averageMass.toFixed(1) : t("planets.unknown")}
        unit={averageMass ? "kg" : ""}
      />
    </div>
  );
};
