import { showForm, showHome } from "../dom.js";
import { isLogin, logout } from "../session.js";
import { deleteDreamHandler } from "./submit.handler.js";

export async function navigationHandler(target: Element, routerOutlet: HTMLDivElement) {
    console.log("Navigation handler--------------------------");
    const isLoginUser = isLogin();
    console.log(isLoginUser);
    // const isLogin = localStorage.getItem("token") ? true : false;

    if (target.matches("#li-home")) {
        console.log("home");
        showHome(routerOutlet, !isLoginUser);//if user is login no show button login
        return;
    }

    if (target.matches("#li-logout")) {
        console.log("logout");
        logout();
        window.location.href = "/frontend/public";
        return;


    }
    //

    if (target.matches("#li-login") || target.matches("#login-button")) {
        logout();//if user esta log and want log first step logout 
        console.log("login");
        showForm(routerOutlet, "login");
        return;
    }
    if (target.matches("#li-register") || target.matches("#register-button")) {
        console.log("register");
        showForm(routerOutlet, "register");
        return;

    }

    if (target.matches("#button-new-dream")) {
        showForm(routerOutlet, "dream");
        return;
    }
    if (target.matches(".span-delete")) {
        await deleteDreamHandler(target, routerOutlet)
        return;
    }

}