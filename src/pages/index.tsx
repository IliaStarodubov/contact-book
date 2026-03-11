import { useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Stack from "react-bootstrap/Stack";
import { FilterBar } from "@/components/molecules/FilterBar";
import { ContactList } from "@/components/organisms/ContactList";
import { ContactModal } from "@/components/organisms/ContactModal";
import type { Contact } from "@/types/contact";

export default function Home() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editContact, setEditContact] = useState<Contact | undefined>(undefined);

  const handleOpenAddModal = () => {
    setEditContact(undefined);
    setShowModal(true);
  };

  const handleOpenEditModal = (contact: Contact) => {
    setEditContact(contact);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <Container className="py-4 py-md-5">
      <Stack gap={4}>
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <h1 className="h3 mb-0">Книга контактов</h1>
          <Button variant="primary" onClick={handleOpenAddModal}>
            Добавить контакт
          </Button>
        </div>

        <FilterBar />
        <ContactList onEdit={handleOpenEditModal} />
      </Stack>

      <ContactModal show={showModal} onHide={handleCloseModal} editContact={editContact} />
    </Container>
  );
}
