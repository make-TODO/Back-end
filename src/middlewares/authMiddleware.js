const http = require('http');
const express = require('express');
const jwt = require('jsonwebtoken');
const { error } = require('console');
const app = express();
const PORT = 3000;

//일단 예시 데이터베이스
const users = [
    {id: 1, name: '김예담'},
    {id: 2, name: '이태연'},
    {id: 3, name: '김지윤'},
];

//인증 및 권한 부여 미들웨어 설정
const authenticateAndAuthorize = (req, res, next) =>{
    const {headers} = req; //req 객체 안에 있는 headers 속성 꺼내서  변수로 바로 씀
    const authToken = headers.authorization; //요청 헤더에 포함한 토큰 가져오기

    if(!authToken){
        res.writeHead(401, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({error: '인증 토큰이 없습니다.'}));
        return;
    }

    //토큰 검증 및 권한 확인 로직
    if(!hasPermission(authToken)){
        res.writeHead(403, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({error: '권한이 없습니다.'}));
        return;
    }

    next();
};

//오류처리 미들 웨어
const errorHandler = (err, req, res, next) =>{
    console.error(err);

    res.writeHead(500, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({error: '서버 오류가 발생했습니다.'}));
};

//------------------------------------------------------------------------------

//권한 확인 함수
function hasPermission(authToken){
    return true;
}
