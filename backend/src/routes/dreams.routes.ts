import express from "express";
import { create, destroy, listAll, listOne } from "../controllers/dreams.controller";

export function configDreamsRoutes (router:express.Router){
    router.get("/dreams",listAll);
    router.get("/dreams/:id",listOne);
    router.post("/dreams",create);
    router.delete("/dreams/:id",destroy);


}
