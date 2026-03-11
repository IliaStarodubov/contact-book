import { useDispatch, useSelector } from "react-redux";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { SortSelect } from "@/components/atoms/SortSelect";
import { TypeSelect } from "@/components/atoms/TypeSelect";
import { setFilterType, setSortOrder } from "@/store/contactsSlice";
import type { AppDispatch, RootState } from "@/store";
import type { ContactType } from "@/types/contact";

export const FilterBar = () => {
    const dispatch = useDispatch<AppDispatch>();
    const filter = useSelector((state: RootState) => state.contacts.filter);

    const handleTypeChange = (type: ContactType | "all") => {
        dispatch(setFilterType(type));
    };

    const handleSortOrderChange = (sortOrder: "newest" | "oldest") => {
        dispatch(setSortOrder(sortOrder));
    };

    return (
        <Row className="g-3">
            <Col xs={12} md={6}>
                <Form.Label htmlFor="contacts-filter-type">
                    Тип контакта
                </Form.Label>
                <TypeSelect
                    id="contacts-filter-type"
                    value={filter.type}
                    onChange={handleTypeChange}
                    includeAllOption
                />
            </Col>
            <Col xs={12} md={6}>
                <Form.Label htmlFor="contacts-sort-order">
                    Сортировка
                </Form.Label>
                <SortSelect
                    id="contacts-sort-order"
                    value={filter.sortOrder}
                    onChange={handleSortOrderChange}
                />
            </Col>
        </Row>
    );
};
