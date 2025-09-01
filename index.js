const { error } = require('console');
const express = require('express');
const app = express();
const port = 3000;
const router = require("./routers/index");
const conexao = require("./infraestrutura/conexao");
const tabelas = require("./infraestrutura/tabelas");


router(app, express);

tabelas.init(conexao);



app.listen(3000,(error)=>{
    if(error){
        console.log("Error");
        console.log(error)
        return;
    }
    console.log("Subiu!!");
});

