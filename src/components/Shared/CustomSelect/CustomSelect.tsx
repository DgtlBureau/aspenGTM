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

interface ICustomSelectProps {
  title: string;
  items: ISelectItem[];
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (value: ISelectItem) => void;
}

const CustomSelect = ({
  items = [],
  placeholder = "Select",
  title = placeholder,
  required = false,
  value,
  onChange,
}: ICustomSelectProps) => {
  const handleChange = (value: string) => {
    const itemObject: ISelectItem | undefined = items.find(
      (item) => item.value === value
    );
    console.log("found", itemObject);
    if (itemObject?.id) {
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
