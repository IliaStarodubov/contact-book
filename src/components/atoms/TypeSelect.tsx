import Form from "react-bootstrap/Form";
import type { ContactType } from "@/types/contact";

type TypeSelectValue = ContactType | "all";

interface TypeSelectProps {
    value: TypeSelectValue;
    onChange: (value: TypeSelectValue) => void;
    includeAllOption?: boolean;
    id?: string;
}

const typeOptions: Array<{ value: ContactType; label: string }> = [
    { value: "phone", label: "Телефон" },
    { value: "email", label: "Email" },
    { value: "telegram", label: "Telegram" },
    { value: "instagram", label: "Instagram" },
];

export const TypeSelect = ({
    value,
    onChange,
    includeAllOption = false,
    id,
}: TypeSelectProps) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(event.target.value as TypeSelectValue);
    };

    return (
        <Form.Select id={id} value={value} onChange={handleChange}>
            {includeAllOption && <option value="all">Все типы</option>}
            {typeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </Form.Select>
    );
};
