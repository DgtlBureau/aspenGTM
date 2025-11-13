import { Input } from "@/components/ui/input";

interface ICustomInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const CustomInput = ({ label, value, onChange }: ICustomInputProps) => {
  return (
    <label>
      <strong className="font-medium">{label}</strong>
      <Input
        className="block mt-2"
        type="number"
        placeholder="Number"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};

export default CustomInput;
