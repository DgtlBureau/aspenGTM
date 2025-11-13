"use client";

import IndustryCalculator from "@/components/IndustryCalculator/IndustryCalculator";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "@/lib/store/store";
import { useRef } from "react";

export default function Home() {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <IndustryCalculator />
    </Provider>
  );
}
