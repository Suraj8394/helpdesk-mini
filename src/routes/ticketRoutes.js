import { Router } from 'express';
import { createTicket, listTickets, getTicket, updateTicket, deleteTicket, addComment } from '../controllers/ticketController.js';

const r = Router();

r.post('/tickets', createTicket);
r.get('/tickets', listTickets);
r.get('/tickets/:id', getTicket);
r.patch('/tickets/:id', updateTicket);
r.delete('/tickets/:id', deleteTicket);

r.post('/tickets/:id/comments', addComment);

export default r;
