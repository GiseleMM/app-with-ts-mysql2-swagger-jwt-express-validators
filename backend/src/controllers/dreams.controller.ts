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
        const id=req.params.id;
        // const [result] = await dbconnection.query("SELECT * FROM dreams WHERE id=? ;",[id]);
        const result=await listOneDream(Number(id));//VALIDATE
        return res.status(200).json({ ok: true, message: "Get One", error: null, data: result });

    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }

}
export async function create(req: Request, res: Response) {
    try {
        console.log(req.body);
        const { userId, title, content, dreamType, dangerLevel } = req.body;

        if (!userId || !title || !content) return;// improve validation
        /* dreams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(100) NOT NULL,
        content TEXT NOT NULL,
        dream_type ENUM('Lúcido', 'Pesadilla', 'Abstracto', 'Feliz') NOT NULL,
        danger_level INT NOT NULL CHECK (danger_level BETWEEN 0 AND 100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE*/
        // const [result] = await dbconnection.query("INSERT INTO dreams (user_id,title,content,dream_type,danger_level) VALUES (?,?,?,?,?);", [userId, title, content, dreamType, dangerLevel])
        const result=await createDream({title:title,content:content,danger_level:dangerLevel,dream_type:dreamType,user_id:userId})

        console.log(result);
        return res.status(201).json({ ok: true, message: "Creted resource", data: result, error: null });

    } catch (error) {
        console.log(error)
        res.status(400).json({ ok: false, message: "Not created resource", data: null, error: error })
    }


}
export async function destroy(req: Request, res: Response) {
    try {
          const id=req.params.id;
        // const [result] = await dbconnection.query("DELETE FROM dreams WHERE id=? ;",[id]);
        const result =await deleteDream(Number(id));
        return res.status(200).json({ ok: true, message: "DELETE", error: null, data: result });


    } catch (error) {
        return res.status(400).json({ ok: false, message: "", data: null, error: error })
    }
}