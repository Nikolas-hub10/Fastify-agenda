import { contactRepository } from "./contact.repository.js";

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
};
