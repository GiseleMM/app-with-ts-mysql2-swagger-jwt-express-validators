import { Request, Response } from "express";
import bcryptjs from "bcryptjs";
import { createUser, deleteUser, IUser, listOneUser, listUsers } from "../models/users.model";

import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET } from "../config/confing";
export async function login(req: Request, res: Response) {
    try {
        // get data req
        const { username, password } = req.body;
        // const user = await listOneUser(username) as IUser[];
        const user = (res as any).user;

        console.log("login>>>>",user);
        if (user == null) return res.status(400).json({ ok: false, message: "user not exist", data: null, error: user });

        const matches = await bcryptjs.compare(password, user.password_hash);
        if (!matches) return res.status(400).json({ ok: false, message: "Error login ", data: null, error: "invalid credentials" })

        //create token
        const token = jsonwebtoken.sign({ ...user }, `${JWT_SECRET}`,{expiresIn:"1d"});// no possible  undefided  for that reason-->`` 
        console.log("Creo token--->",token);
        return res.status(200).json({ ok: true, message: "login ok", data: user, token });

    } catch (error) {
        res.status(400).json({ ok: false, message: "Error login ", data: null, error: error })
    }
}
;
export async function register(req: Request, res: Response) {
    try {

        const { username, password } = req.body;// validation
        const userExit=(res as any).user;//if is null so username not register
        console.log("register>>>>",userExit);
        if(userExit!=null) return res.status(400).json({ok:false,message :"username already exist",error:"username exist",data:null})
        // valitation unique userne with database///
        const hashedPassword = await bcryptjs.hash(password, 10);
        // console.log("password y hashed Password ",password, hashedPassword);// generete error en console only see
        const result = await createUser({ username, password_hash: hashedPassword });
        return res.status(201).json({ ok: true, message: "successfully registered user ", error: null, data: result });


    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error in register", error: error, data: null });
    }




}
export async function listAll(req: Request, res: Response) {
    try {
        // const [result] = await dbconnection.query("SELECT * FROM users");
        const result = await listUsers();
        return res.status(200).json({ ok: true, message: "Get all", error: null, data: result });
    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error get all ", data: null, error: error })
    }

}
export async function listOne(req: Request, res: Response) {
    try {
        const username = req.params.username;
        // const [result] = await dbconnection.query("SELECT * FROM users WHERE username=? ;", [username]);
        const result = await listOneUser(username);
        return res.status(200).json({ ok: true, message: "Get One", error: null, data: result });

    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error get one", data: null, error: error })
    }

}
// export async function create(req: Request, res: Response) {
//     try {
//         console.log(req.body);
//         const { username, passwordHash } = req.body;//USERNAME UNIQUE

//         if (!username || !passwordHash) return res.status(400).json("input invalid");// improve validation
//         /* dreams (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         user_id INT NOT NULL,
//         title VARCHAR(100) NOT NULL,
//         content TEXT NOT NULL,
//         dream_type ENUM('Lúcido', 'Pesadilla', 'Abstracto', 'Feliz') NOT NULL,
//         danger_level INT NOT NULL CHECK (danger_level BETWEEN 0 AND 100),
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE*/
//         // const [result] = await dbconnection.query("INSERT INTO users (username,password_hash) VALUES (?,?);", [username, passwordHash]);
//         const result = await createUser({ username, password_hash: passwordHash });
//         console.log(result);
//         return res.status(201).json({ ok: true, message: "Creted resource", data: result, error: null });

//     } catch (error) {
//         console.log(error)
//         res.status(400).json({ ok: false, message: "Not created resource", data: null, error: error })
//     }


// }
export async function destroy(req: Request, res: Response) {
    try {
        const id = req.params.id;
        // const [result] = await dbconnection.query("DELETE FROM users WHERE id=? ;", [id]);
        const result = await deleteUser(Number(id));
        return res.status(200).json({ ok: true, message: "DELETE", error: null, data: result });


    } catch (error) {
        return res.status(400).json({ ok: false, message: "Error delete", data: null, error: error })
    }
}