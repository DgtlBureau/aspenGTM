import SavingsChart from "../Chart/Chart";
import Calculator from "./Calculator/Calculator";
import IndustryDefaults from "./IndustryDefaults/IndustryDefaults";

const IndustryCalculator = () => {
  return (
    <div className="p-8">
      <main className="flex gap-8 max-w-[1920px] mx-auto ">
        <section className="max-w-[480px] flex flex-col gap-8 flex-1">
          <Calculator />
          <IndustryDefaults />
        </section>
        <section className="w-full flex-1 min-w-0">
          <div className="w-full h-full min-h-[400px]">
            <SavingsChart />
          </div>
        </section>
      </main>
    </div>
  );
};

export default IndustryCalculator;
