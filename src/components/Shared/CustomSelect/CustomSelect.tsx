import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface ISelectItem {
  id: number | null;
  value: string;
  display_name: string;
}

interface ICustomSelectProps<T extends ISelectItem> {
  title: string;
  items: T[];
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (value: T) => void;
}

const CustomSelect = <T extends ISelectItem>({
  items = [],
  placeholder = "Select",
  title = placeholder,
  required = false,
  value,
  onChange,
}: ICustomSelectProps<T>) => {
  const handleChange = (selectedValue: string) => {
    const itemObject = items.find((item) => item.value === selectedValue);

    if (itemObject && itemObject.id !== null) {
      onChange(itemObject);
    }
  };

  return (
    <Select value={value} required={required} onValueChange={handleChange}>
      <label>
        <span>{title}</span>
        <SelectTrigger className="mt-2 w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.id} value={item.value}>
              {item.display_name}
            </SelectItem>
          ))}
        </SelectContent>
      </label>
    </Select>
  );
};

export default CustomSelect;
