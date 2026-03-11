import Offcanvas from "react-bootstrap/Offcanvas";
import { ContactForm } from "@/components/molecules/ContactForm";
import type { Contact } from "@/types/contact";

interface ContactModalProps {
    show: boolean;
    onHide: () => void;
    editContact?: Contact;
}

export const ContactModal = ({
    show,
    onHide,
    editContact,
}: ContactModalProps) => {
    const title = editContact ? "Редактировать контакт" : "Добавить контакт";

    return (
        <Offcanvas show={show} onHide={onHide} placement="end">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>{title}</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                <ContactForm initialValues={editContact} onSuccess={onHide} />
            </Offcanvas.Body>
        </Offcanvas>
    );
};
