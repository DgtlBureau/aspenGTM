"use client";

import { Provider } from "react-redux";
import { AppStore, makeStore } from "@/lib/store/store";
import { useRef } from "react";
import Layout from "@/components/Layout/Layout";

export default function Home() {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <Layout />
    </Provider>
  );
}
