import type { FastifyReply } from "fastify";
import type { ZodSchema } from "zod";

export function validate<T>(schema: ZodSchema<T>, data: unknown, reply: FastifyReply): T | null {
  const result = schema.safeParse(data);

  if (!result.success) {
    const errors = result.error.issues.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));
    reply.status(400).send({ errors });
    return null;
  }

  return result.data;
}
