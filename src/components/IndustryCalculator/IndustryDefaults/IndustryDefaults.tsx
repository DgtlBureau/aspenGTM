import CustomInput from "@/components/Shared/CustomInput/CustomInput";
import {
  handleChangeAverageCostOfUnplannedRepairs,
  handleChangeAverageCostOfWaste,
  handleChangeAverageCostPerHour,
  handleChangeExpectedRatioOfRepairs,
} from "@/lib/store/calculator/calculatorSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";

enum ResetTypes {
  COST_PER_HOUR = "COST_PER_HOUR",
  UNPLANNED_REPAIRS = "UNPLANNED_REPAIRS",
  COST_OF_WASTE = "COST_OF_WASTE",
  EXPECTED_RATION = "EXPECTED_RATIO",
}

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

  const handleResetValue = (type: ResetTypes) => {
    switch (type) {
      case ResetTypes.COST_PER_HOUR: {
        dispatch(
          handleChangeAverageCostPerHour(state.industry.averageCostPerHour)
        );
        break;
      }
      case ResetTypes.UNPLANNED_REPAIRS: {
        dispatch(
          handleChangeAverageCostOfUnplannedRepairs(
            state.industry.averageCostOfUnplannedRepairs
          )
        );
        break;
      }
      case ResetTypes.COST_OF_WASTE: {
        dispatch(
          handleChangeAverageCostOfWaste(state.industry.averageCostOfWaste)
        );
        break;
      }
      case ResetTypes.EXPECTED_RATION: {
        dispatch(
          handleChangeExpectedRatioOfRepairs(
            state.industry.expectedRatioOfRepairs
          )
        );
        break;
      }
    }
  };

  return (
    <section className="flex flex-col gap-4">
      <strong>Industry Average Costs</strong>
      <p className="mt-2">
        Default values based on industry selection. You can customize these
        values if needed.
      </p>
      <div className="w-full h-px bg-neutral-300 mt-2" />

      <section>
        <CustomInput
          label="Average cost per hour of unplanned downtime"
          value={String(state.averageCostPerHour)}
          onChange={handleUpdateCostPerHour}
        />
        <button
          onClick={() => handleResetValue(ResetTypes.COST_PER_HOUR)}
          className="border-none outline-none bg-none m-0 p-0 text-blue-400 text-sm cursor-pointer"
        >
          Reset to industry defaults
        </button>
      </section>
      <section>
        <CustomInput
          label="Average cost of unplanned repairs for mechanical failures"
          value={String(state.averageCostOfUnplannedRepairs)}
          onChange={handleUpdateUnplannedRepairs}
        />
        <button
          onClick={() => handleResetValue(ResetTypes.UNPLANNED_REPAIRS)}
          className="border-none outline-none bg-none m-0 p-0 text-blue-400 text-sm cursor-pointer"
        >
          Reset to industry defaults
        </button>
      </section>
      <section>
        <CustomInput
          label="Average cost of waste and cleanup per unplanned downtime event"
          value={String(state.averageCostOfWaste)}
          onChange={handleUpdateCostOfWaste}
        />
        <button
          onClick={() => handleResetValue(ResetTypes.COST_OF_WASTE)}
          className="border-none outline-none bg-none m-0 p-0 text-blue-400 text-sm cursor-pointer"
        >
          Reset to industry defaults
        </button>
      </section>
      <section>
        <CustomInput
          label="Expected ratio of repairs to machines annually (%)"
          value={String(state.expectedRatioOfRepairs)}
          onChange={handleUpdateExpectedRatio}
        />
        <button
          onClick={() => handleResetValue(ResetTypes.EXPECTED_RATION)}
          className="border-none outline-none bg-none m-0 p-0 text-blue-400 text-sm cursor-pointer"
        >
          Reset to industry defaults
        </button>
      </section>
    </section>
  );
};

export default IndustryDefaults;
