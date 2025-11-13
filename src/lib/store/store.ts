import { configureStore } from "@reduxjs/toolkit";
import calculatorSlice from "./calculator/calculatorSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      calculator: calculatorSlice,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
