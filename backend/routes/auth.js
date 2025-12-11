const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');
// Register
router.post('/register', async (req,res)=>{
  try{
    const {name,email,password} = req.body;
    if(!name||!email||!password) return res.status(400).json({msg:'Missing fields'});
    let user = await User.findOne({email});
    if(user) return res.status(400).json({msg:'User exists'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    user = new User({name,email,password:hash});
    await user.save();
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'secretkey', {expiresIn:'7d'});
    res.json({token, user: {id:user._id, name:user.name, email:user.email}});
  }catch(e){ console.error(e); res.status(500).send('Server error');}
});
// Login
router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email||!password) return res.status(400).json({msg:'Missing fields'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({msg:'Invalid credentials'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'secretkey', {expiresIn:'7d'});
    res.json({token, user: {id:user._id, name:user.name, email:user.email}});
  }catch(e){ console.error(e); res.status(500).send('Server error');}
});
// Get current user
router.get('/me', auth, async (req,res)=>{
  try{
    const user = await User.findById(req.user);
    res.json({id:user._id, name:user.name, email:user.email});
  }catch(e){ console.error(e); res.status(500).send('Server error');}
});
module.exports = router;
