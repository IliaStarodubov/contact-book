import {
    Controller,
    type Control,
    type FieldErrors,
    type UseFormRegister,
} from "react-hook-form";
import Form from "react-bootstrap/Form";
import { TypeSelect } from "@/components/atoms/TypeSelect";
import type { ContactFormValues } from "@/components/molecules/contactForm.types";

interface ContactFormFieldsProps {
    control: Control<ContactFormValues>;
    register: UseFormRegister<ContactFormValues>;
    errors: FieldErrors<ContactFormValues>;
}

export const ContactFormFields = ({
    control,
    register,
    errors,
}: ContactFormFieldsProps) => {
    return (
        <>
            <Form.Group className="mb-3" controlId="contact-form-type">
                <Form.Label>Тип контакта</Form.Label>
                <Controller
                    control={control}
                    name="type"
                    render={({ field }) => (
                        <TypeSelect
                            id="contact-form-type-select"
                            value={field.value}
                            onChange={(type) => {
                                if (type === "all") {
                                    return;
                                }

                                field.onChange(type);
                            }}
                        />
                    )}
                />
                {errors.type?.message && (
                    <Form.Text className="text-danger">
                        {errors.type.message}
                    </Form.Text>
                )}
            </Form.Group>

            <Form.Group className="mb-3" controlId="contact-form-value">
                <Form.Label>Контакт</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Введите телефон, email или другой контакт"
                    isInvalid={Boolean(errors.value?.message)}
                    {...register("value")}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.value?.message}
                </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contact-form-description">
                <Form.Label>Описание</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Например: личный, рабочий, основной"
                    isInvalid={Boolean(errors.description?.message)}
                    {...register("description")}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.description?.message}
                </Form.Control.Feedback>
            </Form.Group>
        </>
    );
};
