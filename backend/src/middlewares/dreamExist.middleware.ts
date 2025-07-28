import { Request,Response,NextFunction } from "express";
import { listOneDream } from "../models/dreams.model";

export async function dreamExist(req:Request,res:Response,next:NextFunction) {
    try {
        console.log("MIDDLEWARE DREAM EXIST ---->id",req.params.id);
        const {id}=req.params;
        
        const result=await listOneDream(Number(id));
        (res as any).dream=result;
        next();
    } catch (error) {
        res.status(400).json({error:error,message:"failed  in middleware dream exist",data:null,ok:false})
    }
    
}