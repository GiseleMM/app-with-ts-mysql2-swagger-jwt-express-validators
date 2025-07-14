import { Request, Response } from "express";
import { dbconnection } from "../db/conexion";
export async function login(req: Request, res: Response) {
    try {
        // get data req
        const { username, password } = req.body;
        
        //

    } catch (error) {
        res.status(400).json({ ok: false, message: "Error login ", data: null, error: error })
    }


}
;
export async function register(req: Request, res: Response) {

}
export async function listAll(req: Request, res: Response) {
    try {
        const [result] = await dbconnection.query("SELECT * FROM users");
        return res.status(200).json({ ok: true, message: "Get all", error: null, data: result });
    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error get all ", data: null, error: error })
    }

}
export async function listOne(req: Request, res: Response) {
    try {
        const username = req.params.username;
        const [result] = await dbconnection.query("SELECT * FROM users WHERE username=? ;", [username]);
        return res.status(200).json({ ok: true, message: "Get One", error: null, data: result });

    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error get one", data: null, error: error })
    }

}
export async function create(req: Request, res: Response) {
    try {
        console.log(req.body);
        const { username, passwordHash } = req.body;//USERNAME UNIQUE

        if (!username || !passwordHash) return res.status(400).json("input invalid");// improve validation
        /* dreams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(100) NOT NULL,
        content TEXT NOT NULL,
        dream_type ENUM('Lúcido', 'Pesadilla', 'Abstracto', 'Feliz') NOT NULL,
        danger_level INT NOT NULL CHECK (danger_level BETWEEN 0 AND 100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE*/
        const [result] = await dbconnection.query("INSERT INTO users (username,password_hash) VALUES (?,?);", [username, passwordHash]);

        console.log(result);
        return res.status(201).json({ ok: true, message: "Creted resource", data: result, error: null });

    } catch (error) {
        console.log(error)
        res.status(400).json({ ok: false, message: "Not created resource", data: null, error: error })
    }


}
export async function destroy(req: Request, res: Response) {
    try {
        const id = req.params.id;
        const [result] = await dbconnection.query("DELETE FROM users WHERE id=? ;", [id]);
        return res.status(200).json({ ok: true, message: "DELETE", error: null, data: result });


    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error delete", data: null, error: error })
    }
}