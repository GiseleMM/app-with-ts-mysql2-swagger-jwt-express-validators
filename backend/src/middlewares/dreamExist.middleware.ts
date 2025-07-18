import { Request,Response,NextFunction } from "express";
import { listOneDream } from "../models/dreams.model";

export async function dreamExist(req:Request,res:Response,next:NextFunction) {
    try {
        const {id}=req.params;
        
        const result=await listOneDream(Number(id));
        (res as any).dream=result;
        next();
    } catch (error) {
        res.status(400).json({error:"Error id of dream",message:"id error",data:null,ok:false})
    }
    
}