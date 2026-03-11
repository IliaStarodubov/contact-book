import Stack from "react-bootstrap/Stack";
import { ContactCard } from "@/components/molecules/ContactCard";
import type { Contact, ContactType } from "@/types/contact";

interface ContactGroupProps {
    type: ContactType;
    contacts: Contact[];
    onEdit: (contact: Contact) => void;
}

const groupTitleByType: Record<ContactType, string> = {
    phone: "Телефон",
    email: "Email",
    telegram: "Telegram",
    instagram: "Instagram",
};

export const ContactGroup = ({ type, contacts, onEdit }: ContactGroupProps) => {
    if (!contacts.length) {
        return null;
    }

    return (
        <section>
            <h5 className="mb-3">{groupTitleByType[type]}</h5>
            <Stack gap={2}>
                {contacts.map((contact) => (
                    <ContactCard
                        key={contact.id}
                        contact={contact}
                        onEdit={onEdit}
                    />
                ))}
            </Stack>
        </section>
    );
};
