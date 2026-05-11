import { userRepository } from "./user.repository.js";
import type { CreateUserInput } from "./user.types.js";

export const userService = {
  async create(input: CreateUserInput) {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new Error("Este e-mail já está cadastrado.");
    }
    return userRepository.create(input);
  },

  async getByEmail(email: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error("Usuário não encontrado.");
    }
    return user;
  },
};
