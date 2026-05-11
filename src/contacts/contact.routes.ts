import type { FastifyInstance } from "fastify";
import { authHook } from "../shared/auth.hook.js";
import { contactService } from "./contact.service.js";

export async function contactRoutes(app: FastifyInstance) {
  app.addHook("preHandler", authHook);

  app.post("/contacts", async (request, reply) => {
    const { name, email, phone } = request.body as {
      name: string;
      email: string;
      phone: string;
    };

    try {
      const contact = await contactService.create({
        name,
        email,
        phone,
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
    const { id } = request.params as { id: string };
    const { name, email, phone } = request.body as {
      name?: string;
      email?: string;
      phone?: string;
    };

    try {
      const contact = await contactService.update(id, request.authenticatedUser.id, {
        name,
        email,
        phone,
      });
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
