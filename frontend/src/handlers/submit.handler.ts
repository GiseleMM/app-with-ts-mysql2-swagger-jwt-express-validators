
import { changeLogInOut, showCards, showMessage, showForm } from "../dom.js";
import { fetchDeleteDream, fetchListDreams, fetchNewDream } from "../fetch/fetchDreams.js";
import { fetchRegisterUser, fetchLoginUser } from "../fetch/fetchUsers.js";
import { Dream } from "../models/dream.interface.js";
import { User } from "../models/user.interface.js";
import { getTokenLocalStorage, getUserLocalStorage, login } from "../session.js";

async function newDreamSubmit(routerOutlet: HTMLDivElement, newDream: Dream) {

    const token = getTokenLocalStorage();
    if (!token) {
        showMessage(routerOutlet, "without token ", "Failed new Dream");
        return;
    }

    const resultNewDream = await fetchNewDream(token, newDream);
    if (resultNewDream.ok) {
        const dreams = await fetchListDreams(token);
        if (dreams.ok) {
            showCards(routerOutlet, dreams.data);
        } else {
            showMessage(routerOutlet, dreams.message, "Failed list Dreams");
            return;
        }
    } else {
        showMessage(routerOutlet, resultNewDream.message, "Failed new Dream");
        return;
    }

}

async function loginSubmit(routerOutlet: HTMLDivElement, user: User) {

    const result = await fetchLoginUser(user);

    if (result.ok && result.token) {
        changeLogInOut(true);//shows logout button
        login(result.token, result.data);
        // localStorage.setItem("token", result.token);

        const resultListDream = await fetchListDreams(result.token);

        if (resultListDream.ok) {
            showCards(routerOutlet, resultListDream.data);
        }
        else {
            showMessage(routerOutlet, resultListDream.message, "Error😪 We apologize for any inconvenience caused.");

        }

    } else {
        //<button type="button" data-toggle="modal" data-target="#myModal">Launch modal</button>
        console.log("RESULT OK FALSE", result);
        showMessage(routerOutlet, result.message, "Error😪 We apologize for any inconvenience caused.");

    }
}
async function registerSubmit(routerOutlet: HTMLDivElement, user: User) {

    const result = await fetchRegisterUser(user);
    if (result.ok) {
        //login -->register
        showForm(routerOutlet, "login");
    } else {
        console.log("RESULT OK FALSE", result);
        showMessage(routerOutlet, result.message, "Error😪 We apologize for any inconvenience caused.");

    }
}
export async function submitHandler(target: Element, routerOutlet: HTMLDivElement) {


    if (target.matches("#form-dream")) {

        console.log("form-dream --> target", target);

        const { content, title } = getDataFormDream();
        if (content.trim() == "" || title.trim() == "") return;
        const userJson = getUserLocalStorage();
        console.log("get user local storage", userJson);
        if (!userJson || !(JSON.parse(userJson) as User)) {
            showMessage(routerOutlet, "Error in new dream", "Failed")
            return;
        }
        const user = JSON.parse(userJson) as User;
        const newDream: Dream = { user_id: user.id!, title: title, content: content };
        console.log("new dream", newDream);
        newDreamSubmit(routerOutlet, newDream);

        return;
    }
    const { password, username } = getDataFormUser();
    if (password.trim() == "" || (username.trim() == "")) return;

    if (target.matches("#register-submit")) {
        console.log("register");
        await registerSubmit(routerOutlet, { password, username });
        return;
    }
    if (target.matches("#login-submit")) {
        console.log("login");
        await loginSubmit(routerOutlet, { password, username });
        return;
    }


};

export async function deleteDreamHandler(target: Element, routerOutlet: HTMLDivElement) {
    const id = target.id;

    console.log(id);
    const token = getTokenLocalStorage();
    if (!token) {
        showMessage(routerOutlet, "Failed delete dream without authorization", "Error");
        return;
    }
    const result = await fetchDeleteDream(token, Number(id));
    if (!result.ok) {
        showMessage(routerOutlet, "Failed delete dream", "Error");
        return;
    }
    const { data } = await fetchListDreams(token);
    showCards(routerOutlet, data);

}



function getDataFormUser(): { password: string, username: string } {
    const password = (document.querySelector("#floatingPassword") as HTMLInputElement).value;
    const username = (document.querySelector("#floatingUsername") as HTMLInputElement).value;
    console.log("password email", password, username);
    return { password, username }

}
function getDataFormDream(): { content: string, title: string } {
    const title = (document.querySelector("#txtTitle") as HTMLInputElement).value;
    const content = (document.querySelector("#txtContent") as HTMLTextAreaElement).value;
    console.log("content title", content, title);
    return { content, title }

}
