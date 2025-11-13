import CustomInput from "@/components/Shared/CustomInput/CustomInput";
import { Input } from "@/components/ui/input";

const IndustryDefaults = () => {
  return (
    <section className="flex flex-col gap-4">
      <strong>Industry Average Costs</strong>
      <p className="mt-2">
        Default values based on industry selection. You can customize these
        values if needed.
      </p>
      <div className="w-full h-px bg-neutral-300 mt-2" />

      <CustomInput label="Average cost per hour of unplanned downtime" />
      <CustomInput label="Average cost of unplanned repairs for mechanical failures" />
      <CustomInput label="Average cost of waste and cleanup per unplanned downtime event" />
      <CustomInput label="Expected ratio of repairs to machines annually (%)" />
    </section>
  );
};

export default IndustryDefaults;
