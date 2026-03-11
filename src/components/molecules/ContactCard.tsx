import { useDispatch } from "react-redux";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Stack from "react-bootstrap/Stack";
import { ContactBadge } from "@/components/atoms/ContactBadge";
import { deleteContact } from "@/store/contactsSlice";
import type { AppDispatch } from "@/store";
import type { Contact } from "@/types/contact";

interface ContactCardProps {
    contact: Contact;
    onEdit: (contact: Contact) => void;
}

export const ContactCard = ({ contact, onEdit }: ContactCardProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const handleEditClick = () => {
        onEdit(contact);
    };

    const handleDeleteClick = () => {
        const isConfirmed = window.confirm(
            "Вы уверены, что хотите удалить контакт?",
        );

        if (!isConfirmed) {
            return;
        }

        dispatch(deleteContact(contact.id));
    };

    return (
        <Card>
            <Card.Body className="d-flex justify-content-between align-items-start gap-3">
                <Stack gap={2}>
                    <ContactBadge type={contact.type} />
                    <div className="fw-semibold">{contact.value}</div>
                    <div className="text-muted">{contact.description}</div>
                </Stack>
                <Stack direction="horizontal" gap={2}>
                    <Button
                        variant="outline-secondary"
                        onClick={handleEditClick}
                    >
                        Редактировать
                    </Button>
                    <Button
                        variant="outline-danger"
                        onClick={handleDeleteClick}
                    >
                        Удалить
                    </Button>
                </Stack>
            </Card.Body>
        </Card>
    );
};
