import type { FastifyInstance } from "fastify";
import { authHook } from "../shared/auth.hook.js";
import { validate } from "../shared/validate.js";
import { createContactSchema, updateContactSchema } from "./contact.schema.js";
import { contactService } from "./contact.service.js";

export async function contactRoutes(app: FastifyInstance) {
  app.addHook("preHandler", authHook);

  app.post("/contacts", async (request, reply) => {
    const body = validate(createContactSchema, request.body, reply);
    if (!body) return;

    try {
      const contact = await contactService.create({
        ...body,
        userId: request.authenticatedUser.id,
      });
      return reply.status(201).send(contact);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao criar contato.";
      return reply.status(400).send({ error: message });
    }
  });

  app.get("/contacts", async (request, reply) => {
    const contacts = await contactService.listByUser(request.authenticatedUser.id);
    return reply.send(contacts);
  });

  app.put("/contacts/:id", async (request, reply) => {
    const body = validate(updateContactSchema, request.body, reply);
    if (!body) return;

    const { id } = request.params as { id: string };

    try {
      const contact = await contactService.update(id, request.authenticatedUser.id, body);
      return reply.send(contact);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao atualizar contato.";
      return reply.status(400).send({ error: message });
    }
  });

  app.delete("/contacts/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    try {
      await contactService.remove(id, request.authenticatedUser.id);
      return reply.status(204).send();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao excluir contato.";
      return reply.status(400).send({ error: message });
    }
  });
}
