import { db } from "../shared/database.js";
import type { Contact, CreateContactInput, UpdateContactInput } from "./contact.types.js";

export const contactRepository = {
  async create(input: CreateContactInput): Promise<Contact> {
    return db.contact.create({ data: input });
  },

  async findByUserId(userId: string): Promise<Contact[]> {
    return db.contact.findMany({
      where: { userId },
      orderBy: { name: "asc" },
    });
  },

  async findById(id: string): Promise<Contact | null> {
    return db.contact.findUnique({ where: { id } });
  },

  async update(id: string, input: UpdateContactInput): Promise<Contact> {
    return db.contact.update({ where: { id }, data: input });
  },

  async delete(id: string): Promise<void> {
    await db.contact.delete({ where: { id } });
  },
};
