import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/molecules/ContactForm";
import { createContact, createContactsState } from "@/test/factories/contactFactory";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("ContactForm", () => {
    afterEach(() => {
        jest.useRealTimers();
    });

    it("показывает ошибку валидации для обязательного поля value", async () => {
        const user = userEvent.setup();

        renderWithProviders(<ContactForm onSuccess={jest.fn()} />, {
            preloadedState: {
                contacts: createContactsState({ contactList: [] }),
            },
        });

        await user.click(screen.getByRole("button", { name: "Добавить контакт" }));

        expect(
            await screen.findByText("Введите значение контакта"),
        ).toBeInTheDocument();
    });

    it("в режиме создания добавляет контакт в store и показывает success", async () => {
        const user = userEvent.setup();
        const handleSuccess = jest.fn();

        const { store } = renderWithProviders(<ContactForm onSuccess={handleSuccess} />, {
            preloadedState: {
                contacts: createContactsState({ contactList: [] }),
            },
        });

        await user.type(screen.getByLabelText("Контакт"), "test@example.com");
        await user.type(screen.getByLabelText("Описание"), "Рабочий");
        await user.click(screen.getByRole("button", { name: "Добавить контакт" }));

        expect(
            await screen.findByText("Контакт успешно добавлен"),
        ).toBeInTheDocument();
        await waitFor(() =>
            expect(store.getState().contacts.contactList).toHaveLength(1),
        );
        expect(store.getState().contacts.contactList[0]).toMatchObject({
            type: "phone",
            value: "test@example.com",
            description: "Рабочий",
        });
        expect(handleSuccess).not.toHaveBeenCalled();
    });

    it("в режиме редактирования обновляет существующий контакт", async () => {
        const user = userEvent.setup();
        const existingContact = createContact({
            id: "edit-1",
            type: "email",
            value: "old@example.com",
            description: "Старое описание",
        });
        const handleSuccess = jest.fn();

        const { store } = renderWithProviders(
            <ContactForm initialValues={existingContact} onSuccess={handleSuccess} />,
            {
                preloadedState: {
                    contacts: createContactsState({ contactList: [existingContact] }),
                },
            },
        );

        await user.clear(screen.getByLabelText("Контакт"));
        await user.type(screen.getByLabelText("Контакт"), "new@example.com");
        await user.clear(screen.getByLabelText("Описание"));
        await user.type(screen.getByLabelText("Описание"), "Новое описание");
        await user.click(screen.getByRole("button", { name: "Сохранить изменения" }));

        expect(
            await screen.findByText("Контакт успешно обновлён"),
        ).toBeInTheDocument();
        await waitFor(() =>
            expect(store.getState().contacts.contactList[0]).toMatchObject({
                id: "edit-1",
                type: "email",
                value: "new@example.com",
                description: "Новое описание",
            }),
        );
        expect(handleSuccess).not.toHaveBeenCalled();
    });

    it("вызывает onSuccess через 2 секунды после успешной отправки", async () => {
        jest.useFakeTimers();
        const handleSuccess = jest.fn();
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
        const existingContact = createContact({
            id: "timer-contact",
            type: "phone",
            value: "+7 999 555 44 33",
            description: "Таймер",
        });

        renderWithProviders(
            <ContactForm initialValues={existingContact} onSuccess={handleSuccess} />,
            {
                preloadedState: {
                    contacts: createContactsState({ contactList: [existingContact] }),
                },
            },
        );

        await act(async () => {
            await user.click(
                screen.getByRole("button", { name: "Сохранить изменения" }),
            );
        });

        await act(async () => {
            await Promise.resolve();
        });

        act(() => {
            jest.advanceTimersByTime(1999);
        });

        expect(handleSuccess).not.toHaveBeenCalled();
        act(() => {
            jest.advanceTimersByTime(1);
        });

        expect(handleSuccess).toHaveBeenCalledTimes(1);
    });
});
