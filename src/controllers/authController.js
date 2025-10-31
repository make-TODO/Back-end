const user = require('../models/user');
const express = require('express');
const app = express();
const mysql = require('mysql');
const session = require('express-session')(session);
const router = express.Router();

//로그인과 회원가입

//세션 설정
let options = {
    host: 'localhost',
    user: 'root',
    password: 'password',
    detabase: 'user'
};

let sessionStore = new MySQLStore(options);

app.use(session({
    secret: 'my key',
    resave: false,
    saveUninitalized: true,
    store: sessionStore
}))

//sql 연동
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'user'
});

connection.connect();
app.set('views', './views');
app.use(express.json());
app/use(express.urlencoded({extended: true}));

router.get('/api/', (req,res)=>{
    res.render('login');
});

router.get('/api/register', (req, res)=>{
    res.render('register');
});

//회원가입
router.post('/api/register', (req, res) => {
    const name = req.body.name;
    const pw = req.body.pw;
    let sql_insert = {name:name, pw:pw}; //데이터 베이스에 저장할 객체 생성
    connection.query('select name from user_info where name=?',[name], (err,rows)=>{ //여기서 rows : 쿼리 실행 결과 배열
        if(rows.length){
            res.json({'result':'fail'}); // 데이터가 존재하기에 fail
        }else{
            connection.query('insert into user_info set?', sql_insert, (err,rows)=>{
                if(err) throw err; //오류 생기면 중단
                console.log('ok');
                res.json({'result':'ok'});
            });
        }
    });
});

//로그인
router.post('/api/login', (req, res) => {
    const name = req.body.name;
    const pw = req.body.pw;
    let sql_insert = ({name:name, pw:pw});

    connection.query('select * from user_info where name=?', [name], (err,rows)=>{ 
        if(rows.length){
            if(rows[0].name === name){
                connection.query('select * from user_info where pw=?', [pw], (err,rows)=>{
                    if(err){
                        throw err;
                    }
                    if(rows.length){ //레코드 수 확인(사용자 수)
                        req.session.uname = rows[0].name;
                        req.session.upw = rows[0].pw; //세션 뽑기
                        req.session.isLogined = true;
                        req.session.save(()=>{
                            res.json({'result':'ok'});
                        });
                    }else{
                        res.json({'result': 'pwfalse'}); //패스워드 잘못
                    }
                });
            }
        }else{
            res.json({'result':'idfalse'}); //아이디 잘못
        }
    });
});

//로그아웃
router.get('/api/logout', (req, res) => {
    delete req.session.uname;
    delete req.session.upw;
    delete req.session.isLogined;
    req.session.save(()=>{
        res.redirect('/api/login'); //다른 URL로 이동시키는 메소드
    });
});

module.exports = router;