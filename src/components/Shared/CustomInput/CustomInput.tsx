import { Input } from "@/components/ui/input";

interface ICustomInputProps {
  label: string;
}

const CustomInput = ({ label }: ICustomInputProps) => {
  return (
    <label>
      <strong className="font-medium">{label}</strong>
      <Input className="block mt-2" type="number" placeholder="Number" />
    </label>
  );
};

export default CustomInput;
