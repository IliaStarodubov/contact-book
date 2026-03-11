import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactCard } from "@/components/molecules/ContactCard";
import { createContact, createContactsState } from "@/test/factories/contactFactory";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("ContactCard", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("вызывает onEdit с текущим контактом", async () => {
        const user = userEvent.setup();
        const contact = createContact({
            id: "contact-1",
            type: "phone",
            value: "+7 999 111 22 33",
        });
        const handleEdit = jest.fn();

        const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(true);
        renderWithProviders(<ContactCard contact={contact} onEdit={handleEdit} />, {
            preloadedState: {
                contacts: createContactsState({ contactList: [contact] }),
            },
        });

        await user.click(screen.getByRole("button", { name: "Редактировать" }));

        expect(handleEdit).toHaveBeenCalledTimes(1);
        expect(handleEdit).toHaveBeenCalledWith(contact);
        expect(confirmSpy).not.toHaveBeenCalled();
    });

    it("не удаляет контакт, если пользователь отменил подтверждение", async () => {
        const user = userEvent.setup();
        const contact = createContact({ id: "contact-2" });
        const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(false);

        const { store } = renderWithProviders(
            <ContactCard contact={contact} onEdit={jest.fn()} />,
            {
                preloadedState: {
                    contacts: createContactsState({ contactList: [contact] }),
                },
            },
        );

        await user.click(screen.getByRole("button", { name: "Удалить" }));

        expect(confirmSpy).toHaveBeenCalledTimes(1);
        expect(store.getState().contacts.contactList).toHaveLength(1);
    });

    it("удаляет контакт после подтверждения", async () => {
        const user = userEvent.setup();
        const contact = createContact({ id: "contact-3" });
        const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(true);

        const { store } = renderWithProviders(
            <ContactCard contact={contact} onEdit={jest.fn()} />,
            {
                preloadedState: {
                    contacts: createContactsState({ contactList: [contact] }),
                },
            },
        );

        await user.click(screen.getByRole("button", { name: "Удалить" }));

        expect(confirmSpy).toHaveBeenCalledTimes(1);
        expect(store.getState().contacts.contactList).toHaveLength(0);
    });
});
