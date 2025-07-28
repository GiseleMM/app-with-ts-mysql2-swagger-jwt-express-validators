import { showCards, showMessage } from "../dom";
import { fetchListDreams, fetchNewDream } from "../fetch/fetchDreams";
import { Dream } from "../models/dream.interface";
import { getTokenLocalStorage } from "../session";

export async function newDreamHandler(routerOutlet: HTMLDivElement, dream: Dream) {

    const token = getTokenLocalStorage();
    if (!token) {
        showMessage(routerOutlet, "You are not authorized for that operation.", "Not approved")
        return;
    }
    const result = await fetchNewDream(token, dream);
    if (result.ok) {
        const resultDreams = await fetchListDreams(token);
        if (resultDreams.ok) {
            showCards(routerOutlet, result.data);
            return;
        }
    }
    showMessage(routerOutlet, "Error in create dream", "Failed")

}