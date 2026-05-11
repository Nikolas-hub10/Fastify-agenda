import { db } from "../shared/database.js";
import type { CreateUserInput, User } from "./user.types.js";

export const userRepository = {
  async create(input: CreateUserInput): Promise<User> {
    return db.user.create({ data: input });
  },

  async findByEmail(email: string): Promise<User | null> {
    return db.user.findUnique({ where: { email } });
  },

  async findById(id: string): Promise<User | null> {
    return db.user.findUnique({ where: { id } });
  },
};
