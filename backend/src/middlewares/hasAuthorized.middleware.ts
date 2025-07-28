
import { Request, Response, NextFunction } from "express";
export async function hasAuthorized(req: Request, res: Response, next: NextFunction) {
    const token = (res as any).token;// get id user for filter dreams
    if (!token) return res.status(401).json({ ok: false, data: null, error: "does not have authorization", message: "does not have authorization" })

        next();
}