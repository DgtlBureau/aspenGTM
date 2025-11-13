import { ISelectItem } from "@/components/Shared/CustomSelect/CustomSelect";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type InsdustryItem = ISelectItem;
type MaintenanceStrategyItem = ISelectItem;

const emptyItem: ISelectItem = {
  id: null,
  value: "",
  display_name: "",
};

export interface CounterState {
  industry: InsdustryItem;
  maintenanceStrategy: MaintenanceStrategyItem;
  numberRotatingAssets: number;

  averageCostPerHour: number;
  averageCostOfUnplannedRepairs: number;
  averageCostOfWaste: number;
  expectedRatioOfRepairs: number;
}

const initialState: CounterState = {
  industry: emptyItem,
  maintenanceStrategy: emptyItem,
  numberRotatingAssets: 0,

  averageCostPerHour: 0,
  averageCostOfUnplannedRepairs: 0,
  averageCostOfWaste: 0,
  expectedRatioOfRepairs: 0,
};

export const calculatorSlice = createSlice({
  name: "calculator",
  initialState,
  reducers: {
    handleChangeIndustry: (state, action: PayloadAction<InsdustryItem>) => {
      state.industry = action.payload;
    },
    handleChangeMaintenanceStrategy: (
      state,
      action: PayloadAction<MaintenanceStrategyItem>
    ) => {
      state.maintenanceStrategy = action.payload;
    },
    handleChangeRotatingAssets: (state, action: PayloadAction<number>) => {
      state.numberRotatingAssets = action.payload;
    },

    handleChangeAverageCostPerHour: (state, action: PayloadAction<number>) => {
      state.averageCostPerHour = action.payload;
    },
    handleChangeAverageCostOfUnplannedRepairs: (
      state,
      action: PayloadAction<number>
    ) => {
      state.averageCostOfUnplannedRepairs = action.payload;
    },
    handleChangeAverageCostOfWaste: (state, action: PayloadAction<number>) => {
      state.averageCostOfWaste = action.payload;
    },
    handleChangeExpectedRatioOfRepairs: (
      state,
      action: PayloadAction<number>
    ) => {
      state.expectedRatioOfRepairs = action.payload;
    },
  },
});

export const {
  handleChangeIndustry,
  handleChangeMaintenanceStrategy,
  handleChangeRotatingAssets,

  handleChangeAverageCostPerHour,
  handleChangeAverageCostOfUnplannedRepairs,
  handleChangeAverageCostOfWaste,
  handleChangeExpectedRatioOfRepairs,
} = calculatorSlice.actions;

export default calculatorSlice.reducer;
