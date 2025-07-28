import express,{Application,json,Request,Response}  from "express";
import cors  from "cors";
import { error } from "console";
import configRouter from "./routes";// function
import { notFound } from "./middlewares/notFound.middleware";
import swaggerUI from "swagger-ui-express";
import swaggerSetup from "./docs/swagger";
import {logMiddleware} from "./middlewares/log.middleware";

const app:Application=express();
//config app
app.set("port",process.env.API_PORT|| 8888);
app.use(cors());// all url
app.use(json());// read request body json
app.use(logMiddleware);// basic logs

//routes
app.get("/api",(req:Request,res:Response)=>{
res.send("🤘​")
});
app.use("/api",configRouter());//dreams y users

//doc
app.use("/documentation",swaggerUI.serve,swaggerUI.setup(swaggerSetup));

// middleware error 
app.use(notFound);

//init server
app.listen(app.get("port"),()=>{
console.log(`Server run in http://localhost:${app.get("port")}`);
}).on("error",(err:Error)=>{console.error(err.message)})