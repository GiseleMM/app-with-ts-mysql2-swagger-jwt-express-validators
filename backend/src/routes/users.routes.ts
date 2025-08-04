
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

/**
 * @openapi
 * /users/register:
 *   post:
 *     tags:
 *       - Users
 *     summary: register user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: register , return token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       401:
 *         description: Credenciales inválidas
 */
    router.post("/users/register",
        checkSchema(schemaUser),
        validationRequest,
        userExist,
        register);
/**
 * @openapi
 * /users/login:
 *   post:
 *     tags:
 *       - Users
 *     summary: Iniciar sesión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso, devuelve token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       401:
 *         description: Credenciales inválidas
 */
    router.post("/users/login",
        checkSchema(schemaUser),
        validationRequest,
        userExist,
        login);

    router.delete("/users/:id",
        userExist,
         destroy);

}
