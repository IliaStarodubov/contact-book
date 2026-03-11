import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { ContactFormFields } from "@/components/molecules/ContactFormFields";
import { contactFormSchema } from "@/components/molecules/contactForm.schema";
import { useSuccessTimer } from "@/components/molecules/useSuccessTimer";
import { addContact, updateContact } from "@/store/contactsSlice";
import type { AppDispatch } from "@/store";
import type { Contact, ContactType } from "@/types/contact";

interface ContactFormProps {
    initialValues?: Contact;
    onSuccess: () => void;
}

interface ContactFormValues {
    type: ContactType;
    value: string;
    description?: string;
}

export const ContactForm = ({ initialValues, onSuccess }: ContactFormProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const { startTimer } = useSuccessTimer();
    const isEditMode = Boolean(initialValues);

    const {
        control,
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: yupResolver(contactFormSchema),
        defaultValues: {
            type: initialValues?.type ?? "phone",
            value: initialValues?.value ?? "",
            description: initialValues?.description ?? "",
        },
    });

    const handleFormSubmit = handleSubmit((formValues) => {
        const preparedValues: ContactFormValues = {
            type: formValues.type,
            value: formValues.value.trim(),
            description: formValues.description?.trim() ?? undefined,
        };

        if (isEditMode && initialValues) {
            dispatch(
                updateContact({
                    id: initialValues.id,
                    ...preparedValues,
                }),
            );
            setSuccessMessage("Контакт успешно обновлён");
        } else {
            dispatch(
                addContact({
                    ...preparedValues,
                }),
            );
            setSuccessMessage("Контакт успешно добавлен");
        }

        startTimer(() => {
            onSuccess();
        }, 2000);
    });

    return (
        <Form onSubmit={handleFormSubmit}>
            {successMessage && (
                <Alert variant="success">{successMessage}</Alert>
            )}
            <ContactFormFields
                control={control}
                register={register}
                errors={errors}
            />

            <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isEditMode ? "Сохранить изменения" : "Добавить контакт"}
            </Button>
        </Form>
    );
};
