import type { FastifyReply, FastifyRequest } from "fastify";
import { userRepository } from "../users/user.repository.js";

export async function authHook(request: FastifyRequest, reply: FastifyReply) {
  const email = request.headers["email"] as string | undefined;

  if (!email) {
    return reply.status(401).send({ error: "Header 'email' é obrigatório para autenticação." });
  }

  const user = await userRepository.findByEmail(email);

  if (!user) {
    return reply.status(401).send({ error: "Usuário não autorizado." });
  }

  request.authenticatedUser = user;
}

declare module "fastify" {
  interface FastifyRequest {
    authenticatedUser: {
      id: string;
      name: string;
      email: string;
      createdAt: Date;
      updatedAt: Date;
    };
  }
}
