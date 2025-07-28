const API_USER = "http://localhost:8888/api/users";
import { IResponse } from "../interfaces/response.interface.js";
// import { User } from "./models/user.interface.js";
import { User } from "../models/user.interface.js";
export async function fetchRegisterUser(body: User): Promise<IResponse> {
    console.log("fetch register user ------------------");
    try {
        const result = await fetch(API_USER + "/register", {
            method: "POST",
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return await result.json();

    } catch (error) {
        return { ok: false, message: "failed connection to database in register user", error: error, data: body }
    }

}
export async function fetchLoginUser(body: User): Promise<IResponse> {
    console.log("fetch login user ------------------");
    try {
        const result = await fetch(API_USER + "/login", {
            method: "POST",
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return await result.json();

    } catch (error) {
        return { ok: false, message: "Failed connection to database in login user", error: error, data: body }
    }


}