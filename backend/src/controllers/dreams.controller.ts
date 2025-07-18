import { Request, Response } from "express";
import { dbconnection } from "../db/conexion";
import { createDream, deleteDream, listDreams } from "../models/dreams.model";
import { ClassifyDream } from "../services/dreamType.service";
export async function listAll(req: Request, res: Response) {
    try {
        // const [result] = await dbconnection.query("SELECT * FROM dreams");

        const result = await listDreams();
        const token = (res as any).token;// get id user for filter dreams
        console.log("in list all>>>", token);
        const resultFilterByUserId = result.filter(dream => dream.user_id == token.id);

        return res.status(200).json({ ok: true, message: "Get all", error: null, data: resultFilterByUserId });
    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }

}
export async function listOne(req: Request, res: Response) {
    try {
        // const id=req.params.id;
        // // const [result] = await dbconnection.query("SELECT * FROM dreams WHERE id=? ;",[id]);
        // const result=await listOneDream(Number(id));//VALIDATE


        const dreamExist = (res as any).dream;// get middleware dreamExist
        const token = (res as any).token;// get id user for filter dreams
        console.log("in list all>>>", token);

        if (dreamExist.user_id != token.user_id) return res.status(401).json({ ok: false, message: "not own", error: "not awn", data: null })

        if (dreamExist == null) return res.status(400).json({ ok: false, message: "dream id not exist", error: "dream id not found", data: null })
        // const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
        // const result =await deleteDream(Number(id));
        return res.status(200).json({ ok: true, message: "Get One", error: null, data: dreamExist });

    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }

}
export async function create(req: Request, res: Response) {
    try {
         // get middleware dreamExist
        const token = (res as any).token;

        // const { user_id, title, content,dream_type,danger_level} = req.body;//remove danger y  type because does it classifyDream fucntion

        const { user_id, title, content} = req.body;
        const {dream_type,danger_level}=ClassifyDream(content);
        

        const result = await createDream({ title, content: content, danger_level, dream_type, user_id })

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
        const dreamExist = (res as any).dream;
       
        const token = (res as any).token;
        if(dreamExist.user_id!=token.id)return res.status(401).json({ok:false,error:"Not authorized",message:"Not authorized",data:null})

        if (dreamExist == null) return res.status(400).json({ ok: false, message: "dream id not exist", error: "dream id not found", data: null })
        // const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
        // const result =await deleteDream(Number(id));

        const result = await deleteDream(dreamExist.id);

        return res.status(200).json({ ok: true, message: "DELETE", error: null, data: result });


    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }
}