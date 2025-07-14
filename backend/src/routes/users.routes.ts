
import express from "express";
import { create, destroy, listAll, listOne } from "../controllers/users.controller";

export function configUsersRoutes (router:express.Router){
    // no use that only login and register
    router.get("/users",listAll);
    router.get("/users/:username",listOne);
    router.post("/users",create);
    router.get("/users/:id",destroy);


}
