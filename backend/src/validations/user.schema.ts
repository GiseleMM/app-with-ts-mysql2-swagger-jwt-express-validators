import {Schema  } from "express-validator";
export const schemaUser: Schema = {
    username: {
        trim: true,
        notEmpty: { errorMessage: "username invalid empty 👀" },
        escape: true,
    },
    password: {
        trim: true,
        notEmpty: { errorMessage: "password invalid empty 👀" },
        escape: true,
    }
}