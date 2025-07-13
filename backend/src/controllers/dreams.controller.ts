import { Request,Response } from "express";
export async function listAll(req:Request,res:Response) {
 res.send("GET ALL");
    
}
export async function listOne(req:Request,res:Response) {
 res.send("GET ONE");
    
}
export async function create(req:Request,res:Response) {
 res.send("POST");
    
}
export async function destroy(req:Request,res:Response) {
 res.send("DELETE");
}