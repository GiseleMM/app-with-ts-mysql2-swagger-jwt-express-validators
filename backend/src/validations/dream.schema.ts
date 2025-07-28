import { Schema } from "express-validator";
import { listOneUserId } from "../models/users.model";


export const idParamsSchema: Schema = {
    id: {
        in: ['params'],  // 🔹 IMPORTANTE: especificar que viene de req.params
        isInt: {
            errorMessage: 'id must be an integer',
        },
        notEmpty: {
            errorMessage: 'id is required',
        },
        toInt:true,
    }
};

export const schemaDream: Schema = {
    user_id: {
        escape: true,
        trim: true,
        notEmpty: { errorMessage: "user_id empty invalid" },
        isNumeric: { errorMessage: "user_id interger" },
        custom:
        {
            options: async (value) => {
                const result = await listOneUserId(value);
                console.log("custom user_id a database", result);

                if (!result) {
                    // <- Esto depende de qué retorna tu función listOneUserId
                    throw new Error("User_id no exist");
                }

                return true;
            },
            errorMessage: "User_id no exist"
        }
    },
    title: {
        escape: true,
        trim: true,
        notEmpty: { errorMessage: "title empty invalid" },
        isLength: {
            options: { max: 100 },
            errorMessage: "title max 100 letters",
        }
    },
    content: {
        escape: true,
        trim: true,
        notEmpty: {
            errorMessage: "content empty invalid"
        }
    },
    // dream_type: {
    //     escape: true,
    //     trim: true,
    //     isInt: {
    //         options: { min: 1, max: 4 },
    //         errorMessage: "dream_type is not abstracto | lúcido | pesadilla | feliz"
    //     }
    // },
    // danger_level: {
    //     escape: true,
    //     trim: true,
    //     notEmpty: { errorMessage: "danger_level not empty" },
    //     isInt: {
    //         options: {
    //             min: 1,
    //             max: 100
    //         },
    //         errorMessage: "danger_level not integer min 1 max 100"
    //     },



    // }
}