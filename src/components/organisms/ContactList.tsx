import { useSelector } from "react-redux";
import Alert from "react-bootstrap/Alert";
import Stack from "react-bootstrap/Stack";
import { ContactGroup } from "@/components/organisms/ContactGroup";
import { selectGroupedContacts } from "@/store/contactsSlice";
import type { Contact, ContactType } from "@/types/contact";

interface ContactListProps {
    onEdit: (contact: Contact) => void;
}

const displayOrder: ContactType[] = ["phone", "email", "telegram", "instagram"];

export const ContactList = ({ onEdit }: ContactListProps) => {
    const groupedContacts = useSelector(selectGroupedContacts);
    const nonEmptyTypes = displayOrder.filter(
        (type) => groupedContacts[type].length > 0,
    );

    if (!nonEmptyTypes.length) {
        return <Alert variant="info">Контакты не найдены</Alert>;
    }

    return (
        <Stack gap={4}>
            {nonEmptyTypes.map((type) => (
                <ContactGroup
                    key={type}
                    type={type}
                    contacts={groupedContacts[type]}
                    onEdit={onEdit}
                />
            ))}
        </Stack>
    );
};
