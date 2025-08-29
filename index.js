const { error } = require('console');
const express = require('express');
const app = express();
const port = 3000;
const router = require("./routers/index");

router(app);

app.listen(3000,(error)=>{
    if(error){
        console.log("Error");
        return;
    }
    console.log("Subiu!!");
});

