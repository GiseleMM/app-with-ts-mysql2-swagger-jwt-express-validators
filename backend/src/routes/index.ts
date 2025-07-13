import express from "express";
import { configDreamsRoutes } from "./dreams.routes";
import { configUsersRoutes } from "./users.routes";

 const router=express.Router();
 // function that return object router with config
 function configRouter():express.Router{
    configDreamsRoutes(router);
    configUsersRoutes(router);

    return router;
 }
 export default configRouter;