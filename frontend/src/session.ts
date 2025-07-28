import { User } from "./models/user.interface";

export function logout()
{
    localStorage.removeItem("token");
    localStorage.removeItem("user");

}
export function login(token:string,user:User) {
    localStorage.setItem("token",token);
    localStorage.setItem("user",JSON.stringify(user));
    
}
export function getTokenLocalStorage():string|null
{
    return localStorage.getItem("token");

}
export function getUserLocalStorage():string|null{
    return localStorage.getItem("user");

}
export function isLogin()
{
    return localStorage.getItem("token") ? true : false;
}