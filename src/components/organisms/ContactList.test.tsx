import { screen } from "@testing-library/react";
import { ContactList } from "@/components/organisms/ContactList";
import { createContact, createContactsState } from "@/test/factories/contactFactory";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("ContactList", () => {
    it("показывает сообщение, когда контактов нет", () => {
        renderWithProviders(<ContactList onEdit={jest.fn()} />, {
            preloadedState: {
                contacts: createContactsState({ contactList: [] }),
            },
        });

        expect(screen.getByText("Контакты не найдены")).toBeInTheDocument();
    });

    it("рендерит только непустые группы контактов", () => {
        renderWithProviders(<ContactList onEdit={jest.fn()} />, {
            preloadedState: {
                contacts: createContactsState({
                    contactList: [
                        createContact({ type: "phone", value: "+7 999 000 00 01" }),
                        createContact({ type: "email", value: "mail@example.com" }),
                    ],
                }),
            },
        });

        expect(screen.getByRole("heading", { name: "Телефон" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Email" })).toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Telegram" })).not.toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Instagram" })).not.toBeInTheDocument();
    });
});
