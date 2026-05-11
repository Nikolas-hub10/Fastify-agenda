import { db } from "../shared/database.js";
import type { Contact, CreateContactInput, UpdateContactInput } from "./contact.types.js";

export const contactRepository = {
  async create(input: CreateContactInput): Promise<Contact> {
    return db.contact.create({ data: input });
  },
};
