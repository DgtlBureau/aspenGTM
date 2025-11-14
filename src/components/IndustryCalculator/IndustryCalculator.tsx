import { useAppSelector } from "@/lib/store/hooks";
import SavingsChart from "../Chart/Chart";
import Calculator from "./Calculator/Calculator";
import IndustryDefaults from "./IndustryDefaults/IndustryDefaults";
import { getCalculation } from "./Calculator/types";
import { Button } from "../ui/button";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import BarChart from "../BarChart/BarChart";

const IndustryCalculator = () => {
  const {
    numberRotatingAssets,
    maintenanceStrategy,
    expectedRatioOfRepairs,
    averageCostOfUnplannedRepairs,
    averageCostPerHour,
    averageCostOfWaste,
  } = useAppSelector((state) => state.calculator);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const swiperRef = useRef<any>(null);
  const [currentChart, setCurrentChart] = useState<"savings" | "bar">(
    "savings"
  );

  const {
    expectedNumberOfUnplannedRepairsAnnually,
    avoidedNumberOfUnplannedRepairsAnnually,
    meanTimeToRepairPerUnplannedIncidentHours,
    expectedHoursOfUnplannedDowntime,
    expectedHoursOfUnplannedDowntimeAvoided,
    annualCostOfLostProduction,
    reductionOfAnnualCostOfLostProduction,
    expectedAnnualCostOfRepairs,
    reductionOfExpectedAnnualCostOfRepairs,
    annualCostOfProductWasteAndCleanup,
    avoidedAnnualCostOfProductWasteAndCleanup,
    directAnnualCostOfUnplannedDowntime,
    projectedReductionInAnnualCosts,
  } = getCalculation(
    maintenanceStrategy.auguryMachineHealthDiagnosisSuccessRate,
    numberRotatingAssets,
    expectedRatioOfRepairs,
    averageCostPerHour,
    averageCostOfUnplannedRepairs,
    averageCostOfWaste
  );

  const handleToggleDetails = () => {
    setIsDetailsOpen((prevState) => !prevState);
  };

  const calculationData = [
    {
      id: 1,
      name: "Number of assets:",
      value: numberRotatingAssets,
    },
    {
      id: 2,
      name: "Expected number of unplanned repairs annually:",
      value: expectedNumberOfUnplannedRepairsAnnually,
    },
    {
      id: 3,
      name: "Avoided number of unplanned repairs annually:",
      value: avoidedNumberOfUnplannedRepairsAnnually,
    },
    {
      id: 4,
      name: "Mean time to repair per unplanned incident (hours):",
      value: meanTimeToRepairPerUnplannedIncidentHours,
    },
    {
      id: 5,
      name: "Expected hours of unplanned downtime:",
      value: expectedHoursOfUnplannedDowntime,
    },
    {
      id: 6,
      name: "Expected hours of unplanned downtime avoided:",
      value: expectedHoursOfUnplannedDowntimeAvoided,
    },
    {
      id: 7,
      name: "Annual cost of lost production:",
      value: `${annualCostOfLostProduction}$`,
    },
    {
      id: 8,
      name: "Reduction of annual cost of lost production:",
      value: `${reductionOfAnnualCostOfLostProduction}$`,
    },
    {
      id: 9,
      name: "Expected annual cost of repairs:",
      value: `${expectedAnnualCostOfRepairs}$`,
    },
    {
      id: 10,
      name: "Reduction of expected annual cost of repairs:",
      value: `${reductionOfExpectedAnnualCostOfRepairs}$`,
    },
    {
      id: 11,
      name: "Annual cost of product waste & cleanup:",
      value: `${annualCostOfProductWasteAndCleanup}$`,
    },
    {
      id: 12,
      name: "Avoided annual cost of product waste & cleanup:",
      value: `${avoidedAnnualCostOfProductWasteAndCleanup}$`,
    },
    {
      id: 13,
      name: "Direct annual costs of unplanned downtime:",
      value: `${directAnnualCostOfUnplannedDowntime}$`,
    },
    {
      id: 14,
      name: "Projected reduction in annual costs:",
      value: `${projectedReductionInAnnualCosts}$`,
    },
  ];

  const handleNextChart = () => {
    setCurrentChart(currentChart === "savings" ? "bar" : "savings");
  };

  const handlePrevChart = () => {
    setCurrentChart(currentChart === "savings" ? "bar" : "savings");
  };

  return (
    <div className="p-8">
      <div className="p-8">
        <main className="flex flex-col xl:flex-row gap-8 max-w-[1920px]">
          <section className="xl:max-w-[480px] w-full flex flex-col gap-8 flex-1">
            <Calculator />
            <IndustryDefaults />
          </section>
          <section className="w-full flex-1 min-w-0">
            <div className="w-full h-full relative bg-gray-50 rounded-lg border">
              <div className="w-full h-full p-4">
                {currentChart === "savings" ? (
                  <SavingsChart key="savings-chart" />
                ) : (
                  <BarChart key="bar-chart" />
                )}
              </div>

              <button
                className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors border"
                onClick={handlePrevChart}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors border"
                onClick={handleNextChart}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                <button
                  className={`w-3 h-3 rounded-full ${
                    currentChart === "savings"
                      ? "bg-neutral-400"
                      : "bg-gray-300"
                  }`}
                  onClick={() => setCurrentChart("savings")}
                />
                <button
                  className={`w-3 h-3 rounded-full ${
                    currentChart === "bar" ? "bg-neutral-400" : "bg-gray-300"
                  }`}
                  onClick={() => setCurrentChart("bar")}
                />
              </div>
            </div>
          </section>
        </main>
        <Button
          onClick={handleToggleDetails}
          className="font-light w-full bg-neutral-700 mt-5 max-w-[1920px]"
        >
          {isDetailsOpen ? "Hide details 	↑" : "Expand details ↓"}
        </Button>
        {isDetailsOpen && (
          <>
            <h4 className="font-medium text-2xl mt-5">
              {maintenanceStrategy.display_name}
            </h4>
            <section className="grid grid-cols-2 mt-2 bg-neutral-200 gap-px border border-neutral-200">
              {calculationData.map((item) => {
                return (
                  <React.Fragment key={item.id}>
                    <span className="bg-white p-2">{item.name}</span>
                    <span className="bg-white p-2">{item.value}</span>
                  </React.Fragment>
                );
              })}
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default IndustryCalculator;
