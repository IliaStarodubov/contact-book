import Form from "react-bootstrap/Form";

type SortOrder = "newest" | "oldest";

interface SortSelectProps {
    value: SortOrder;
    onChange: (value: SortOrder) => void;
    id?: string;
}

export const SortSelect = ({ value, onChange, id }: SortSelectProps) => {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(event.target.value as SortOrder);
    };

    return (
        <Form.Select id={id} value={value} onChange={handleChange}>
            <option value="newest">Сначала новые</option>
            <option value="oldest">Сначала старые</option>
        </Form.Select>
    );
};
