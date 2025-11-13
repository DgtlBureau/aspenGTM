import CustomInput from "@/components/Shared/CustomInput/CustomInput";
import {
  handleChangeAverageCostOfUnplannedRepairs,
  handleChangeAverageCostOfWaste,
  handleChangeAverageCostPerHour,
  handleChangeExpectedRatioOfRepairs,
} from "@/lib/store/calculator/calculatorSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";

const IndustryDefaults = () => {
  const state = useAppSelector((state) => state.calculator);
  const dispatch = useAppDispatch();

  const handleUpdateCostPerHour = (value: string) => {
    dispatch(handleChangeAverageCostPerHour(Number(value)));
  };

  const handleUpdateUnplannedRepairs = (value: string) => {
    dispatch(handleChangeAverageCostOfUnplannedRepairs(Number(value)));
  };

  const handleUpdateCostOfWaste = (value: string) => {
    dispatch(handleChangeAverageCostOfWaste(Number(value)));
  };

  const handleUpdateExpectedRatio = (value: string) => {
    dispatch(handleChangeExpectedRatioOfRepairs(Number(value)));
  };

  return (
    <section className="flex flex-col gap-4">
      <strong>Industry Average Costs</strong>
      <p className="mt-2">
        Default values based on industry selection. You can customize these
        values if needed.
      </p>
      <div className="w-full h-px bg-neutral-300 mt-2" />

      <CustomInput
        label="Average cost per hour of unplanned downtime"
        value={String(state.averageCostPerHour)}
        onChange={handleUpdateCostPerHour}
      />
      <CustomInput
        label="Average cost of unplanned repairs for mechanical failures"
        value={String(state.averageCostOfUnplannedRepairs)}
        onChange={handleUpdateUnplannedRepairs}
      />
      <CustomInput
        label="Average cost of waste and cleanup per unplanned downtime event"
        value={String(state.averageCostOfWaste)}
        onChange={handleUpdateCostOfWaste}
      />
      <CustomInput
        label="Expected ratio of repairs to machines annually (%)"
        value={String(state.expectedRatioOfRepairs)}
        onChange={handleUpdateExpectedRatio}
      />
    </section>
  );
};

export default IndustryDefaults;
