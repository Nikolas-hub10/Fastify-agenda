import type { FastifyInstance } from "fastify";
import { validate } from "../shared/validate.js";
import { createUserSchema } from "./user.schema.js";
import { userService } from "./user.service.js";

export async function userRoutes(app: FastifyInstance) {
  app.post("/users", async (request, reply) => {
    const body = validate(createUserSchema, request.body, reply);
    if (!body) return;

    try {
      const user = await userService.create(body);
      return reply.status(201).send(user);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao criar usuário.";
      return reply.status(400).send({ error: message });
    }
  });

  app.get("/users/me", async (request, reply) => {
    const email = request.headers["email"] as string | undefined;

    if (!email) {
      return reply.status(401).send({ error: "Header 'email' é obrigatório." });
    }

    try {
      const user = await userService.getByEmail(email);
      return reply.send(user);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao buscar usuário.";
      return reply.status(404).send({ error: message });
    }
  });
}
