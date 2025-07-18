import { Response, Request, NextFunction } from "express";
import { listOneUser } from "../models/users.model";

// middleare used in login and register to check if username exists in database
export async function userExist(req: Request, res: Response, next: NextFunction) {
    try {
        const { username, password } = req.body;
        console.log("middleware user Exit", username,password);
    
        //conection to the database
        const result = await listOneUser(username);

        // if (result && result[0].username == username) {
        if (result && result.username == username) {
            // data step in the next middleware o ruta in response.user
            (res as any).user = result;
            // (res as any).user = result[0];
                 console.log((res as any).user);

        } else {
            
            (res as any).user = null;  // if no exite username 
        }
        next();//always step to next middleware only add user to the response

    } catch (error) {
        console.log(error);
        res.status(500).json({ ok: false, message: "Error in userExit middleware", data: null, error: "Middleware userExit " });
    }

}