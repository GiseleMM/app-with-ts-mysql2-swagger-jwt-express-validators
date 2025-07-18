import { Request, Response } from "express";
import { dbconnection } from "../db/conexion";
import { createDream, deleteDream, listDreams, listOneDream } from "../models/dreams.model";
export async function listAll(req: Request, res: Response) {
    try {
        // const [result] = await dbconnection.query("SELECT * FROM dreams");
        const result =await listDreams();
        return res.status(200).json({ ok: true, message: "Get all", error: null, data: result });
    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }

}
export async function listOne(req: Request, res: Response) {
    try {
        // const id=req.params.id;
        // // const [result] = await dbconnection.query("SELECT * FROM dreams WHERE id=? ;",[id]);
        // const result=await listOneDream(Number(id));//VALIDATE


          const dreamExist=(res as any).dream;
        if(dreamExist==null)return res.status(400).json({ok:false,message:"dream id not exist",error:"dream id not found",data:null})
        // const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
        // const result =await deleteDream(Number(id));
        return res.status(200).json({ ok: true, message: "Get One", error: null, data: dreamExist });

    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }

}
export async function create(req: Request, res: Response) {
    try {
        console.log(req.body);
        const { user_id, title, content, dream_type, danger_level } = req.body;

        const result=await createDream({title,content:content,danger_level,dream_type,user_id})

        console.log(result);
        return res.status(201).json({ ok: true, message: "Creted resource", data: result, error: null });

    } catch (error) {
        console.log(error)
        res.status(400).json({ ok: false, message: "Not created resource", data: null, error: error })
    }


}
export async function destroy(req: Request, res: Response) {
    try {
        //   const id=req.params.id;
        const dreamExist=(res as any).dream;
        if(dreamExist==null)return res.status(400).json({ok:false,message:"dream id not exist",error:"dream id not found",data:null})
        // const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
        // const result =await deleteDream(Number(id));

        const result =await deleteDream(dreamExist.id);      

        return res.status(200).json({ ok: true, message: "DELETE", error: null, data: result });


    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }
}