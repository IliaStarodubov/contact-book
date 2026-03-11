import reducer, {
    addContact,
    deleteContact,
    selectFilteredContacts,
    selectGroupedContacts,
    setFilterType,
    setSortOrder,
    updateContact,
} from "@/store/contactsSlice";
import type { RootState } from "@/store";
import type { ContactsState } from "@/types/contact";
import { createContact, createContactsState } from "@/test/factories/contactFactory";

jest.mock("uuid", () => ({
    v4: () => "generated-id",
}));

const createRootState = (contactsState: ContactsState): RootState =>
    ({ contacts: contactsState }) as RootState;

describe("contactsSlice reducers", () => {
    it("добавляет контакт с сгенерированным id", () => {
        const state = createContactsState();

        const nextState = reducer(
            state,
            addContact({
                type: "email",
                value: "new@example.com",
                description: "Рабочий email",
            }),
        );

        expect(nextState.contactList).toHaveLength(1);
        expect(nextState.contactList[0]).toEqual({
            id: "generated-id",
            type: "email",
            value: "new@example.com",
            description: "Рабочий email",
        });
    });

    it("обновляет существующий контакт по id", () => {
        const contact = createContact({
            id: "contact-1",
            type: "phone",
            value: "+7 999 111-22-33",
        });
        const state = createContactsState({ contactList: [contact] });

        const nextState = reducer(
            state,
            updateContact({
                ...contact,
                value: "+7 999 000-00-00",
                description: "Обновлённый номер",
            }),
        );

        expect(nextState.contactList[0]).toEqual({
            ...contact,
            value: "+7 999 000-00-00",
            description: "Обновлённый номер",
        });
    });

    it("удаляет контакт по id", () => {
        const firstContact = createContact({ id: "contact-1" });
        const secondContact = createContact({ id: "contact-2" });
        const state = createContactsState({
            contactList: [firstContact, secondContact],
        });

        const nextState = reducer(state, deleteContact("contact-1"));

        expect(nextState.contactList).toHaveLength(1);
        expect(nextState.contactList[0].id).toBe("contact-2");
    });

    it("меняет фильтр по типу контакта", () => {
        const state = createContactsState();

        const nextState = reducer(state, setFilterType("telegram"));

        expect(nextState.filter.type).toBe("telegram");
    });

    it("меняет порядок сортировки", () => {
        const state = createContactsState();

        const nextState = reducer(state, setSortOrder("oldest"));

        expect(nextState.filter.sortOrder).toBe("oldest");
    });
});

describe("contactsSlice selectors", () => {
    it("selectFilteredContacts фильтрует контакты по типу", () => {
        const state = createRootState(
            createContactsState({
                contactList: [
                    createContact({ id: "c1", type: "phone", value: "phone-1" }),
                    createContact({ id: "c2", type: "email", value: "email-1" }),
                    createContact({ id: "c3", type: "phone", value: "phone-2" }),
                ],
                filter: { type: "phone", sortOrder: "oldest" },
            }),
        );

        const result = selectFilteredContacts(state);

        expect(result.map((contact) => contact.id)).toEqual(["c1", "c3"]);
    });

    it("selectFilteredContacts учитывает порядок newest", () => {
        const state = createRootState(
            createContactsState({
                contactList: [
                    createContact({ id: "c1", type: "phone" }),
                    createContact({ id: "c2", type: "email" }),
                    createContact({ id: "c3", type: "telegram" }),
                ],
                filter: { type: "all", sortOrder: "newest" },
            }),
        );

        const result = selectFilteredContacts(state);

        expect(result.map((contact) => contact.id)).toEqual(["c3", "c2", "c1"]);
    });

    it("selectGroupedContacts возвращает все типы, включая пустые", () => {
        const state = createRootState(
            createContactsState({
                contactList: [createContact({ id: "c1", type: "phone" })],
                filter: { type: "all", sortOrder: "oldest" },
            }),
        );

        const grouped = selectGroupedContacts(state);

        expect(grouped.phone).toHaveLength(1);
        expect(grouped.email).toEqual([]);
        expect(grouped.telegram).toEqual([]);
        expect(grouped.instagram).toEqual([]);
    });
});
