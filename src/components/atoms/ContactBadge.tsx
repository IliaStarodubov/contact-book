import Badge from "react-bootstrap/Badge";
import type { ContactType } from "@/types/contact";

const badgeVariantByType: Record<ContactType, string> = {
    phone: "primary",
    email: "success",
    telegram: "info",
    instagram: "danger",
};

const badgeLabelByType: Record<ContactType, string> = {
    phone: "Телефон",
    email: "Email",
    telegram: "Telegram",
    instagram: "Instagram",
};

export const ContactBadge = ({ type }: { type: ContactType }) => {
    return (
        <Badge bg={badgeVariantByType[type]}>{badgeLabelByType[type]}</Badge>
    );
};
