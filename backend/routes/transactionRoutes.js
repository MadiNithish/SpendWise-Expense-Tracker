import { Router } from 'express';
import mongoose from 'mongoose';
import Transaction from '../models/Transaction.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

router.get('/summary', async (req, res) => {
  try {
    const now = new Date();
    const month = req.query.month || `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
    const [year, monthNum] = month.split('-').map(Number);
    const start = new Date(year, monthNum - 1, 1);
    const end = new Date(year, monthNum, 1);
    const rows = await Transaction.find({ user: req.userId, date: { $gte: start, $lt: end } });
    const income = rows.filter(x => x.type === 'income').reduce((s,x) => s + x.amount, 0);
    const expenses = rows.filter(x => x.type === 'expense').reduce((s,x) => s + x.amount, 0);
    const categories = {};
    rows.filter(x => x.type === 'expense').forEach(x => categories[x.category] = (categories[x.category] || 0) + x.amount);
    const monthly = [];
    for (let i=5; i>=0; i--) {
      const d = new Date(year, monthNum - 1 - i, 1);
      const from = new Date(d.getFullYear(), d.getMonth(), 1);
      const to = new Date(d.getFullYear(), d.getMonth()+1, 1);
      const items = await Transaction.find({ user: req.userId, date: { $gte: from, $lt: to } }).select('type amount');
      monthly.push({
        month: from.toLocaleString('en-US', { month: 'short' }),
        income: items.filter(x=>x.type==='income').reduce((s,x)=>s+x.amount,0),
        expenses: items.filter(x=>x.type==='expense').reduce((s,x)=>s+x.amount,0)
      });
    }
    res.json({ month, income, expenses, balance: income-expenses, count: rows.length,
      categories: Object.entries(categories).map(([name,value])=>({name,value})), monthly });
  } catch { res.status(500).json({ message: 'Unable to load summary' }); }
});

router.get('/', async (req, res) => {
  try {
    const filter = { user: req.userId };
    if (req.query.month) {
      const [y,m] = req.query.month.split('-').map(Number);
      filter.date = { $gte: new Date(y,m-1,1), $lt: new Date(y,m,1) };
    }
    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.json({ transactions });
  } catch { res.status(500).json({ message: 'Unable to load transactions' }); }
});

router.post('/', async (req, res) => {
  try {
    const { title, amount, type, category, date, note } = req.body;
    if (!title?.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !['income','expense'].includes(type) || !category) {
      return res.status(400).json({ message: 'Please provide a valid title, amount, type and category' });
    }
    const transaction = await Transaction.create({ user: req.userId, title: title.trim(), amount: Number(amount), type, category, date: date || new Date(), note: note || '' });
    res.status(201).json({ transaction });
  } catch { res.status(500).json({ message: 'Unable to create transaction' }); }
});

router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid transaction id' });
    const { title, amount, type, category, date, note } = req.body;
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { title, amount: Number(amount), type, category, date, note },
      { new: true, runValidators: true }
    );
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ transaction });
  } catch { res.status(400).json({ message: 'Unable to update transaction' }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Transaction deleted' });
  } catch { res.status(500).json({ message: 'Unable to delete transaction' }); }
});

export default router;
