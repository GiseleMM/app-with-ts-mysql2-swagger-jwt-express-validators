
import express from "express";
import { destroy, listAll, listOne, login, register } from "../controllers/users.controller";
import { userExist } from "../middlewares/userExit.middleware";
import { schemaUser } from "../validations/user.schema";
import { checkSchema } from 'express-validator';
import { validationRequest } from "../middlewares/validationRequest.middleware";


export function configUsersRoutes(router: express.Router) {
    // no use that only login and register
    router.get("/users", listAll);
    router.get("/users/:username", listOne);

    router.post("/users/register",
        checkSchema(schemaUser),
        validationRequest,
        userExist,
        register);

    router.post("/users/login",
        checkSchema(schemaUser),
        validationRequest,
        userExist,
        login);

    router.delete("/users/:id",
        userExist,
         destroy);

}
