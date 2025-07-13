import express,{Application,json,Request,Response}  from "express";
import cors  from "cors";
import { error } from "console";

const app:Application=express();
//config app
app.set("port",process.env.API_PORT);
app.use(cors);
app.use(json());// read request body json

//routes
app.get("/api",(req:Request,res:Response)=>{
res.send("🤘​")
});
//init server
app.listen(app.get("port",()=>{
console.log(`Server run in http://localhost:${app.get("port")}`);
})).on("error",(err:Error)=>{console.error(err.message)})