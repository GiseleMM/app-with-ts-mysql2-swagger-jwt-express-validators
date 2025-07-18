import { NextFunction, Request, Response } from "express";
import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET } from "../config/confing";

export function validationToken(req: Request, res: Response, next: NextFunction) {
    // get token of header req
    // remove "bearer " 
    // JWT.verify
    const token = req.headers["authorization"]?.split("Bearer ");
    console.log(token);
    if (token && [token[1]]) {
        const headerAuth = jsonwebtoken.verify(token[1], `${JWT_SECRET}`);
        console.log(headerAuth);
     
    }
   next(); // test

}