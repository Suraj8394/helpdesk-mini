import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    message: { type: String, required: true }
  },
  { timestamps: true }
);

const TicketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
    status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open' },
    assignee: { type: String, default: '' },
    requester: { type: String, required: true },


    slaHours: { type: Number, default: 24 },
    openedAt: { type: Date, default: Date.now },
    dueAt: { type: Date },
    breached: { type: Boolean, default: false },

    comments: [CommentSchema]
  },
  { timestamps: true }
);

TicketSchema.pre('save', function (next) {
  if (!this.dueAt) {
    const ms = (this.slaHours || 24) * 60 * 60 * 1000;
    this.dueAt = new Date(this.openedAt.getTime() + ms);
  }
  next();
});

export default mongoose.model('Ticket', TicketSchema);
