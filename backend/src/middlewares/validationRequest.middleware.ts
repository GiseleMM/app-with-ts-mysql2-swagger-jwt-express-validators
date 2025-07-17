import { validationResult } from "express-validator";
import { Response, Request, NextFunction } from "express";
export function validationRequest(req: Request, res: Response, next: NextFunction) {
    console.log("---",req.body);
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(400).json({ message: "Request invalid", error: result.array(), data: null });
    }
    next();
}