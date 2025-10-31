const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const router = express.Router();

router.get('/', (req, res)=>{
    if(req.session.isLogined){
        res.render('hidden');
    }else{
        res.render('main');
    }
});

module.exports = router;