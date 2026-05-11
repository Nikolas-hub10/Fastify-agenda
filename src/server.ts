import fastify from "fastify";
import { contactRoutes } from "./contacts/contact.routes.js";
import { userRoutes } from "./users/user.routes.js";

const app = fastify({ logger: true });

app.register(userRoutes);
app.register(contactRoutes);

app.listen({ port: 3000 }, (err, address) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  console.log(`Servidor rodando em ${address}`);
});
