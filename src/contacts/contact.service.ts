import { contactRepository } from "./contact.repository.js";
import type { UpdateContactInput } from "./contact.types.js";

interface CreateContactParams {
  name: string;
  email: string;
  phone: string;
  userId: string;
}

export const contactService = {
  async create(params: CreateContactParams) {
    return contactRepository.create(params);
  },

  async listByUser(userId: string) {
    return contactRepository.findByUserId(userId);
  },

  async update(contactId: string, userId: string, input: UpdateContactInput) {
    const contact = await contactRepository.findById(contactId);

    if (!contact) {
      throw new Error("Contato não encontrado.");
    }

    if (contact.userId !== userId) {
      throw new Error("Sem permissão para editar este contato.");
    }

    return contactRepository.update(contactId, input);
  },

  async remove(contactId: string, userId: string) {
    const contact = await contactRepository.findById(contactId);

    if (!contact) {
      throw new Error("Contato não encontrado.");
    }

    if (contact.userId !== userId) {
      throw new Error("Sem permissão para excluir este contato.");
    }

    await contactRepository.delete(contactId);
  },
};
