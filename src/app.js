const express = require('express');
const app = express();
const userRouter = require('../routes/userRoute');
const mysql = require('mysql');

//api 경로 처리
app.use('/api/auth', userRouter);