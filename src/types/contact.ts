export type ContactType = "phone" | "email" | "telegram" | "instagram";

export interface Contact {
    id: string;
    type: ContactType;
    value: string;
    description?: string;
}

export interface ContactsState {
    contactList: Contact[];
    filter: {
        type: ContactType | "all";
        sortOrder: "newest" | "oldest";
    };
}
