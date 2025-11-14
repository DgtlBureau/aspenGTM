import { Input } from "@/components/ui/input";

interface ICustomInputProps {
  label?: string;
  value: string;
  allowDecimals?: boolean;
  onChange: (value: string) => void;
}

const CustomInput = ({
  label,
  value,
  onChange,
  allowDecimals,
}: ICustomInputProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;

    let pattern = /^\d*$/;
    if (allowDecimals) {
      pattern = /^\d*\.?\d*$/;
    }

    if (newValue === "" || pattern.test(newValue)) {
      onChange(newValue);
    }
  };

  return (
    <label className="block">
      {label && <strong className="font-medium">{label}</strong>}
      <Input
        className="block mt-2"
        placeholder="0"
        value={value}
        onChange={handleChange}
      />
    </label>
  );
};

export default CustomInput;
