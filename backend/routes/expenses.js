const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Expense = require('../models/Expense');
// Create expense
router.post('/', auth, async (req,res)=>{
  try{
    const {title, amount, category, date, notes} = req.body;
    const expense = new Expense({user: req.user, title, amount, category, date, notes});
    const saved = await expense.save();
    res.json(saved);
  }catch(e){ console.error(e); res.status(500).send('Server error');}
});
// Get expenses with optional filters & pagination
router.get('/', auth, async (req,res)=>{
  try{
    const {page=1, limit=20, from, to, category} = req.query;
    const q = {user: req.user};
    if(category) q.category = category;
    if(from || to) q.date = {};
    if(from) q.date.$gte = new Date(from);
    if(to) q.date.$lte = new Date(to);
    const expenses = await Expense.find(q).sort({date:-1}).skip((page-1)*limit).limit(Number(limit));
    const total = await Expense.countDocuments(q);
    res.json({expenses, total});
  }catch(e){ console.error(e); res.status(500).send('Server error');}
});
// Delete
router.delete('/:id', auth, async (req,res)=>{
  try{
    const exp = await Expense.findById(req.params.id);
    if(!exp) return res.status(404).json({msg:'Not found'});
    if(String(exp.user) !== req.user) return res.status(401).json({msg:'Not authorized'});
    await exp.deleteOne();
    res.json({msg:'Deleted'});
  }catch(e){ console.error(e); res.status(500).send('Server error');}
});
module.exports = router;
