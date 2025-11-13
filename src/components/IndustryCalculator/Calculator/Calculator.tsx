import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import CustomSelect, {
  ISelectItem,
} from "../../Shared/CustomSelect/CustomSelect";
import { Input } from "../../ui/input";
import { getCalculation, industries, strategies } from "./types";
import {
  handleChangeAverageCostOfUnplannedRepairs,
  handleChangeAverageCostOfWaste,
  handleChangeAverageCostPerHour,
  handleChangeExpectedRatioOfRepairs,
  handleChangeIndustry,
  handleChangeMaintenanceStrategy,
  handleChangeRotatingAssets,
  InsdustryItem,
  MaintenanceStrategyItem,
} from "@/lib/store/calculator/calculatorSlice";
import { ChangeEvent } from "react";

const Calculator = () => {
  const { industry, numberRotatingAssets, maintenanceStrategy } =
    useAppSelector((state) => state.calculator);
  const dispatch = useAppDispatch();

  const handleChangeIndustrySelect = (industry: InsdustryItem) => {
    dispatch(handleChangeIndustry(industry));
    dispatch(
      handleChangeAverageCostOfUnplannedRepairs(
        industry.averageCostOfUnplannedRepairs
      )
    );
    dispatch(handleChangeAverageCostPerHour(industry.averageCostPerHour));
    dispatch(handleChangeAverageCostOfWaste(industry.averageCostOfWaste));
    dispatch(
      handleChangeExpectedRatioOfRepairs(industry.expectedRatioOfRepairs)
    );
  };

  const handleChangeMaintenanceSelect = (
    maintenance: MaintenanceStrategyItem
  ) => {
    dispatch(handleChangeMaintenanceStrategy(maintenance));
  };

  const handleChangeNumberOfRotatingAssets = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    dispatch(handleChangeRotatingAssets(Number(event.target.value)));
  };

  return (
    <form className="flex flex-col gap-4">
      <CustomSelect<InsdustryItem>
        title="Industry"
        items={industries}
        value={industry.value}
        onChange={handleChangeIndustrySelect}
        placeholder="Industry"
      />
      <label className="block">
        <span>Number of Rotating Assets</span>
        <Input
          value={numberRotatingAssets}
          onChange={handleChangeNumberOfRotatingAssets}
          className="block mt-2"
          type="number"
          placeholder="Number"
        />
      </label>
      <CustomSelect<MaintenanceStrategyItem>
        title="Current Maintenance Strategy"
        items={strategies}
        value={maintenanceStrategy.value}
        onChange={handleChangeMaintenanceSelect}
        placeholder="Current Maintenance Strategy"
      />
    </form>
  );
};

export default Calculator;
