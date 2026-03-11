import type { Contact, ContactType, ContactsState } from "@/types/contact";

interface ContactOverrides extends Partial<Contact> {
    type?: ContactType;
}

let contactCounter = 1;

export const createContact = (overrides: ContactOverrides = {}): Contact => {
    const nextIndex = contactCounter;
    contactCounter += 1;

    return {
        id: overrides.id ?? `contact-${nextIndex}`,
        type: overrides.type ?? "phone",
        value: overrides.value ?? `contact-value-${nextIndex}`,
        description:
            overrides.description ?? `contact-description-${nextIndex}`,
        ...overrides,
    };
};

export const createContactsState = (
    overrides: Partial<ContactsState> = {},
): ContactsState => {
    return {
        contactList: overrides.contactList ?? [],
        filter: {
            type: overrides.filter?.type ?? "all",
            sortOrder: overrides.filter?.sortOrder ?? "newest",
        },
    };
};
