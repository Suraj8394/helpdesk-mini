export function getSlaStatus(ticket) {
  const now = Date.now();
  const due = new Date(ticket.dueAt).getTime();
  const remainingMs = Math.max(0, due - now);
  const breached = now > due && !['resolved', 'closed'].includes(ticket.status);

  const hours = Math.floor(remainingMs / (1000 * 60 * 60));
  const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));

  return { breached, dueAt: ticket.dueAt, remaining: `${hours}h ${minutes}m` };
}
