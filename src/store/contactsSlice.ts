import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import type { Contact, ContactsState, ContactType } from "@/types/contact";
import type { RootState } from "@/store";

const seededContactList: Contact[] = [
    {
        id: uuidv4(),
        type: "phone",
        value: "+7 (900) 123-45-67",
        description: "Личный номер",
    },
    {
        id: uuidv4(),
        type: "email",
        value: "work.mail@example.com",
        description: "Рабочая почта",
    },
    {
        id: uuidv4(),
        type: "telegram",
        value: "@my_telegram",
        description: "Основной Telegram",
    },
    {
        id: uuidv4(),
        type: "instagram",
        value: "@my_instagram",
        description: "Личный Instagram",
    },
];

const initialState: ContactsState = {
    contactList: seededContactList,
    filter: {
        type: "all",
        sortOrder: "newest",
    },
};

const contactsSlice = createSlice({
    name: "contacts",
    initialState,
    reducers: {
        addContact(state, action: PayloadAction<Omit<Contact, "id">>) {
            state.contactList.push({
                ...action.payload,
                id: uuidv4(),
            });
        },
        updateContact(state, action: PayloadAction<Contact>) {
            state.contactList = state.contactList.map((contact) =>
                contact.id === action.payload.id ? action.payload : contact,
            );
        },
        deleteContact(state, action: PayloadAction<string>) {
            state.contactList = state.contactList.filter(
                (contact) => contact.id !== action.payload,
            );
        },
        setFilterType(state, action: PayloadAction<ContactType | "all">) {
            state.filter.type = action.payload;
        },
        setSortOrder(state, action: PayloadAction<"newest" | "oldest">) {
            state.filter.sortOrder = action.payload;
        },
    },
});

const selectContactsState = (state: RootState): ContactsState => state.contacts;

export const selectFilteredContacts = createSelector(
    [selectContactsState],
    ({ contactList, filter }) => {
        const filteredContacts =
            filter.type === "all"
                ? contactList
                : contactList.filter((contact) => contact.type === filter.type);

        if (filter.sortOrder === "newest") {
            return [...filteredContacts].reverse();
        }

        return filteredContacts;
    },
);

export const selectGroupedContacts = createSelector(
    [selectFilteredContacts],
    (contacts) => {
        const groupedContacts: Record<ContactType, Contact[]> = {
            phone: [],
            email: [],
            telegram: [],
            instagram: [],
        };

        contacts.forEach((contact) => {
            groupedContacts[contact.type].push(contact);
        });

        return groupedContacts;
    },
);

export const {
    addContact,
    updateContact,
    deleteContact,
    setFilterType,
    setSortOrder,
} = contactsSlice.actions;

export default contactsSlice.reducer;
