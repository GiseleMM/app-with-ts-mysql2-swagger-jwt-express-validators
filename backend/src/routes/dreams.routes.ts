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
 *     tags:
 *       - Dreams
 *     summary: get all dreams
 *     security:
 *       - bearerAuth: []

 *     responses:
 *       200:
 *         description: Éxito
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Dream'
 *       500:
 *         description: error
 */
    router.get("/dreams",
        verifyToken,
        listAll);
    /**
     * @openapi
     * /dreams:
     *   post:
     *     tags:
     *       - Dreams
     *     summary: Crear un nuevo sueño
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Dream'
     *     responses:
     *       201:
     *         description: Sueño creado correctamente
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Dream'
     *       400:
     *         description: Datos inválidos
     */
    router.post("/dreams",
        verifyToken,
        checkSchema(schemaDream),
        validationRequest,
        create);

    /**
     * @openapi
     * /dreams/{id}:
     *   get:
     *     tags:
     *       - Dreams
     *     summary: Obtener un sueño por ID
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - name: id
     *         in: path
     *         required: true
     *         schema:
     *           type: integer
     *         description: ID del sueño
     *     responses:
     *       200:
     *         description: Éxito
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Dream'
     *       404:
     *         description: Sueño no encontrado
     */
    router.get("/dreams/:id",
        verifyToken,
        checkSchema(idParamsSchema),
        validationRequest,
        dreamExist,
        listOne);

/**
 * @openapi
 * /dreams/{id}:
 *   delete:
 *     tags:
 *       - Dreams
 *     summary: delete dream
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Éxito
 *       404:
 *         description: Sueño no encontrado
 */
    router.delete("/dreams/:id",
        verifyToken,
        checkSchema(idParamsSchema),
        validationRequest,
        dreamExist,
        destroy);


}
