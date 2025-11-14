import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useAppSelector } from "@/lib/store/hooks";
import {
  auguryMachineHealthDiagnosisSuccessRateOfAugury,
  getCalculation,
} from "../IndustryCalculator/Calculator/types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const formatAxisCurrency = (value: number): string => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)}B`;
  } else if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  } else {
    return `$${value.toFixed(0)}`;
  }
};

const formatTooltipCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  } else {
    return `$${value.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
};

const getStepSize = (maxValue: number): number => {
  if (maxValue >= 1000000000) {
    return 500000000;
  } else if (maxValue >= 100000000) {
    return 100000000;
  } else if (maxValue >= 10000000) {
    return 25000000;
  } else if (maxValue >= 1000000) {
    return 5000000;
  } else if (maxValue >= 100000) {
    return 250000;
  } else {
    return 50000;
  }
};

const BarChart: React.FC = ({}) => {
  const {
    numberRotatingAssets,
    maintenanceStrategy,
    expectedRatioOfRepairs,
    averageCostOfUnplannedRepairs,
    averageCostPerHour,
    averageCostOfWaste,
  } = useAppSelector((state) => state.calculator);

  const { projectedReductionInAnnualCosts: auguryTotal, benefitsByYear } =
    getCalculation(
      auguryMachineHealthDiagnosisSuccessRateOfAugury,
      numberRotatingAssets,
      expectedRatioOfRepairs,
      averageCostPerHour,
      averageCostOfUnplannedRepairs,
      averageCostOfWaste
    );

  const { projectedReductionInAnnualCosts: otherTotal } = getCalculation(
    maintenanceStrategy.auguryMachineHealthDiagnosisSuccessRate,
    numberRotatingAssets,
    expectedRatioOfRepairs,
    averageCostPerHour,
    averageCostOfUnplannedRepairs,
    averageCostOfWaste
  );

  const getTotalByYear = (amount: number, years: number) => {
    return Array.from(Array(years + 1)).map((_, index) => {
      return index + 1 * amount;
    });
  };

  const auguryTotalChartData = getTotalByYear(auguryTotal, 3);
  const otherTotalChartData = getTotalByYear(otherTotal, 3);

  const allDataPoints = [...auguryTotalChartData, ...otherTotalChartData];
  const maxValue = Math.max(...allDataPoints);
  const stepSize = getStepSize(maxValue);

  const maxYValue = maxValue * 1.2;

  const auguryNetBenefits = benefitsByYear.map((item) => item.auguryCashable);
  const otherStrategyNet = benefitsByYear.map((item) => item.total);

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          color: "#333333",
          font: {
            size: 12,
            family: "Inter, sans-serif",
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#1f2937",
        bodyColor: "#374151",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        cornerRadius: 6,
        callbacks: {
          label: function (context) {
            const value = context.parsed.y;
            return `${context.dataset.label}: ${formatTooltipCurrency(
              Number(value)
            )}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: maxYValue,
        ticks: {
          callback: function (value) {
            return formatAxisCurrency(Number(value));
          },
          stepSize: stepSize,
          color: "#6b7280",
          font: {
            family: "Inter, sans-serif",
          },
        },
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#6b7280",
          font: {
            family: "Inter, sans-serif",
          },
        },
      },
    },
    layout: {
      padding: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      },
    },
  };

  const data: ChartData<"bar"> = {
    labels: ["Year 1", "Year 2", "Year 3"],
    datasets: [
      {
        label: "Cost",
        data: otherStrategyNet,
        backgroundColor: "rgba(107, 114, 128, 0.8)",
        borderColor: "#6b7280",
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      },
      {
        label: "Benefit",
        data: auguryNetBenefits,
        backgroundColor: "rgba(31, 41, 55, 0.8)",
        borderColor: "#1f2937",
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  return (
    <div className="w-full h-full">
      <Bar options={options} data={data} />
    </div>
  );
};

export default BarChart;
