import {Schema  } from "express-validator";
export const schemaUser: Schema = {
    username: {
        trim: true,
        notEmpty: { errorMessage: "username Empty invalid" },
        escape: true,
    },
    password: {
        trim: true,
        notEmpty: { errorMessage: "password not empty" },
        escape: true,
    }
}