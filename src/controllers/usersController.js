const express = require('express');
const router = express.Router();

router.get('/api/users', (req, res)=>{
    res.json(users);
});

router.get('/api/users/:id', (req, res)=>{
    
});