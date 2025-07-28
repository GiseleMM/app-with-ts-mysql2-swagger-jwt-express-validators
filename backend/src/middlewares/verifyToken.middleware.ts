import { NextFunction, Request, Response } from "express";
import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET } from "../config/confing";


export function verifyToken(req: Request, res: Response, next: NextFunction) {
    // get token of header req
    // remove "bearer " 
    // JWT.verify
        console.log("MIDDLEWARE VERIFY TOKEN---->",req.headers["authorization"]);

    try {
        
        const token = req.headers["authorization"]?.split("Bearer ").pop();
        console.log("Token >>>>>>", token);
        if (token) {
            const decoded = jsonwebtoken.verify(token, `${JWT_SECRET}`);
            (res as any).token = decoded;
            next();
        }
    } catch (error) {
        return res.status(401).json({ ok: false, message: "Not authorized", error, data: null })
    }

}