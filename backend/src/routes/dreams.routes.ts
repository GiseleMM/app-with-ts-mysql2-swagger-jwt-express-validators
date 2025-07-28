import express from "express";
import { create, destroy, listAll, listOne } from "../controllers/dreams.controller";
import { checkSchema } from "express-validator";
import { idParamsSchema, schemaDream } from "../validations/dream.schema";
import { validationRequest } from "../middlewares/validationRequest.middleware";
import { dreamExist } from "../middlewares/dreamExist.middleware";
import { verifyToken } from "../middlewares/verifyToken.middleware";

export function configDreamsRoutes(router: express.Router) {



    /**
    * @openapi
    * /dreams:
    *   get:
    *     summary: get all dreams
    *     responses:
    *       200:
    *         description: {data}
    *         content:
    *           application/json:
    *             schema:
    *               type: array
    *               items:
    *                 $ref: '#/components/schemas/Dream'
    *       400:
    *         description: error
    *         content:
    *           application/json:
    *             schema:
    *               type: object
    
    */
    router.get("/dreams",
        verifyToken,
        listAll);



    router.post("/dreams",
        verifyToken,
        checkSchema(schemaDream),
        validationRequest,
        create);
        
    router.get("/dreams/:id",
        verifyToken,
        checkSchema(idParamsSchema),
        validationRequest,
        dreamExist, 
        listOne);

    router.delete("/dreams/:id",
        verifyToken,
        checkSchema(idParamsSchema),
        validationRequest,
        dreamExist,
        destroy);


}
