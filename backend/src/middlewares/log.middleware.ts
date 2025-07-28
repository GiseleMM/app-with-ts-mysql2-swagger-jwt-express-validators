import { Request, Response, NextFunction } from "express";
export function logMiddleware(req: Request, res: Response, next: NextFunction) {
    console.log("⭐⭐-------------Request---------------------⭐⭐");
    console.log("--------------------------------------------------");

    console.log("URL 👉", req.url);
    console.log("METHOD 👉", req.method);
    console.log("PARAMS 👉", req.params);
    console.log("BODY 👉", req.body);
    console.log("HEADERS AUTHORIZATION 👉", req.headers.authorization);
    console.log("--------------------------------------------------");
    console.log("--------------------------------------------------");

    next();


}