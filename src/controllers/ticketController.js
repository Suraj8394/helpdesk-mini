import Ticket from '../models/Ticket.js';
import { getSlaStatus } from '../utils/sla.js';

export async function createTicket(req, res) {
  try {
    const body = req.body || {};
    const ticket = await Ticket.create(body);
    return res.status(201).json({ ok: true, data: ticket });
  } catch (e) {
    return res.status(400).json({ ok: false, error: e.message });
  }
}

export async function listTickets(req, res) {
  try {
    const { status, assignee, priority, q } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (assignee) filter.assignee = assignee;
    if (priority) filter.priority = priority;
    if (q) filter.$or = [
      { title: new RegExp(q, 'i') },
      { description: new RegExp(q, 'i') },
      { requester: new RegExp(q, 'i') }
    ];

    const items = await Ticket.find(filter).sort({ createdAt: -1 });
    const withSla = items.map((t) => ({ ...t.toObject(), sla: getSlaStatus(t) }));
    res.json({ ok: true, data: withSla });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
}

export async function getTicket(req, res) {
  try {
    const t = await Ticket.findById(req.params.id);
    if (!t) return res.status(404).json({ ok: false, error: 'Not found' });
    res.json({ ok: true, data: { ...t.toObject(), sla: getSlaStatus(t) } });
  } catch (e) {
    res.status(400).json({ ok: false, error: e.message });
  }
}

export async function updateTicket(req, res) {
  try {
    const updates = req.body || {};
    const t = await Ticket.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!t) return res.status(404).json({ ok: false, error: 'Not found' });
    res.json({ ok: true, data: t });
  } catch (e) {
    res.status(400).json({ ok: false, error: e.message });
  }
}

export async function deleteTicket(req, res) {
  try {
    await Ticket.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ ok: false, error: e.message });
  }
}

export async function addComment(req, res) {
  try {
    const { author, message } = req.body || {};
    if (!author || !message) return res.status(400).json({ ok: false, error: 'author & message required' });

    const t = await Ticket.findById(req.params.id);
    if (!t) return res.status(404).json({ ok: false, error: 'Not found' });

    t.comments.push({ author, message });
    await t.save();

    res.status(201).json({ ok: true, data: t });
  } catch (e) {
    res.status(400).json({ ok: false, error: e.message });
  }
}
