import express from "express";
import { create, destroy, listAll, listOne } from "../controllers/dreams.controller";
import { checkSchema } from "express-validator";
import { idParamsSchema, schemaDream } from "../validations/dream.schema";
import { validationRequest } from "../middlewares/validationRequest.middleware";
import { dreamExist } from "../middlewares/dreamExist.middleware";

export function configDreamsRoutes(router: express.Router) {
    router.get("/dreams", listAll);

    router.get("/dreams/:id",
        checkSchema(idParamsSchema),
        validationRequest,
        dreamExist, listOne);

    router.post("/dreams",
        checkSchema(schemaDream),
        validationRequest,
        create);
        
    router.delete("/dreams/:id",
        checkSchema(idParamsSchema),
        validationRequest,
        dreamExist,
        destroy);


}
