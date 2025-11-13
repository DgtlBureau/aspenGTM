// components/SavingsLineChart.tsx
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions,
  ChartData,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface SavingsLineChartProps {
  className?: string;
}

const SavingsLineChart: React.FC<SavingsLineChartProps> = ({
  className = "",
}) => {
  const options: ChartOptions<"line"> = {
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
            return `${context.dataset.label}: $${context.parsed.y}M`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 25,
        ticks: {
          callback: function (value) {
            return `$${value} M`;
          },
          stepSize: 5,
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
    // Add these for better responsive behavior
    layout: {
      padding: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      },
    },
  };

  const data: ChartData<"line"> = {
    labels: ["Year 0", "Year 1", "Year 2", "Year 3"],
    datasets: [
      {
        label: "Augury",
        data: [0, 8.5, 15.2, 21.2],
        borderColor: "#1f2937",
        backgroundColor: "rgba(31, 41, 55, 0.1)",
        borderWidth: 3,
        tension: 0.2,
        pointBackgroundColor: "#1f2937",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: true,
      },
      {
        label: "Threshold System",
        data: [0, 4.2, 12.5, 5.8],
        borderColor: "#6b7280",
        backgroundColor: "rgba(107, 114, 128, 0.1)",
        borderWidth: 3,
        tension: 0.2,
        pointBackgroundColor: "#6b7280",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: true,
      },
    ],
  };

  return <Line className="w-full" options={options} data={data} />;
};

export default SavingsLineChart;
