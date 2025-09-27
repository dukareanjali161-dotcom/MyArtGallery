// import  express from "express";
// let server = express();

//const express = require("express");
//const app = express();
//app.get("/page",(request,response)=>{
    //response.sendFile("./index.html",{root:__dirname})
//});
//app.listen(4000);

const express = require("express");
const server = express();    


server.get("/page",(req,res)=>{
    res.sendFile("./index.html",{root:__dirname})  }
);    


server.get("/serigraph",(req,res)=>{
    res.sendFile("./serigraph.html",{root:__dirname})  }
);   
server.get("/oilpainting",(req,res)=>{
    res.sendFile("./oil.html",{root:__dirname})  }
);
server.get("/folkart",(req,res)=>{
    res.sendFile("./folkart.html",{root:__dirname})  }
);

server.get("/back",(req,res)=>{
    res.sendFile("./index.html",{root:__dirname})  }        
);

server.get("/cart",(req,res)=>{
    res.sendFile("./cart.html",{root:__dirname})  }
);

server.get("/aboutus",(req,res)=>{
    res.sendFile("./aboutus.html",{root:__dirname})  }
);
server.listen(4000); 

