import { Contact, ContactType } from "@/types/contact";

export interface ContactFormProps {
    initialValues?: Contact;
    onSuccess: () => void;
}

export interface ContactFormValues {
    type: ContactType;
    value: string;
    description?: string;
}
