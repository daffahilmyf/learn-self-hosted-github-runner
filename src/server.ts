import fastify, { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { getItems, getItemById, createItem, updateItem, deleteItem } from './services/item.service';

const server: FastifyInstance = fastify({ logger: true });

// Routes
server.get('/items', async (_request: FastifyRequest, _reply: FastifyReply) => {
  return getItems();
});

server.get('/items/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  const { id } = request.params;
  const item = getItemById(parseInt(id));
  if (!item) {
    reply.code(404).send({ message: 'Item not found' });
  }
  return item;
});

server.post('/items', async (request: FastifyRequest<{ Body: { name: string } }>, reply: FastifyReply) => {
  const { name } = request.body;
  if (!name) {
    reply.code(400).send({ message: 'Name is required' });
  }
  const newItem = createItem(name);
  reply.code(201).send(newItem);
});

server.put('/items/:id', async (request: FastifyRequest<{ Params: { id: string }, Body: { name: string } }>, reply: FastifyReply) => {
  const { id } = request.params;
  const { name } = request.body;
  const updatedItem = updateItem(parseInt(id), name);

  if (!updatedItem) {
    reply.code(404).send({ message: 'Item not found' });
  }
  return updatedItem;
});

server.delete('/items/:id', async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  const { id } = request.params;
  const deleted = deleteItem(parseInt(id));

  if (!deleted) {
    reply.code(404).send({ message: 'Item not found' });
  }
  reply.code(204).send();
});

// Run the server!
const start = async () => {
  try {
    await server.listen({ port: 3000 });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

if (require.main === module) {
  start();
}

export default server;
