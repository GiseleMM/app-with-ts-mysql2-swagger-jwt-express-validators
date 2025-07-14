
import express from "express";
import { create, destroy, listAll, listOne, login, register } from "../controllers/users.controller";

export function configUsersRoutes (router:express.Router){
    // no use that only login and register
    router.get("/users",listAll);
    router.get("/users/:username",listOne);
    router.post("/users/register",register);
    router.post("/users/login",login);

    router.get("/users/:id",destroy);


}
