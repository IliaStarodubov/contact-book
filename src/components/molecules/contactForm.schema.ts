import * as yup from "yup";
import type { ContactType } from "@/types/contact";
import type { ContactFormValues } from "@/components/molecules/contactForm.types";

const contactTypeValues: ContactType[] = [
    "phone",
    "email",
    "telegram",
    "instagram",
];

export const contactFormSchema: yup.ObjectSchema<ContactFormValues> = yup
    .object({
        type: yup
            .mixed<ContactType>()
            .oneOf(contactTypeValues, "Выберите корректный тип контакта")
            .required("Выберите тип контакта"),
        value: yup
            .string()
            .trim()
            .required("Введите значение контакта")
            .max(100, "Значение контакта не должно превышать 100 символов"),
        description: yup
            .string()
            .trim()
            .max(120, "Описание не должно превышать 120 символов"),
    })
    .required();
