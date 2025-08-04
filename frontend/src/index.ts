import { navigationHandler } from "./handlers/navigation.handler.js";
import { submitHandler } from "./handlers/submit.handler.js";

window.addEventListener("DOMContentLoaded", () => {
    console.log("Init frontend");

    const routerOutlet = <HTMLDivElement>document.querySelector("#routerOutlet");

    // Registrar el listener de navegación
    document.addEventListener("click", async(event: Event) => {
        const target = event.target as Element;
        console.log(target);
        await navigationHandler(target, routerOutlet);
    });

    // Registrar el listener de submit UNA SOLA VEZ
    routerOutlet.addEventListener("submit", async (event: Event) => {
        console.log("submit event----------------------------");
        event.preventDefault();
        event.stopPropagation();
        const target = event.target as Element;
        await submitHandler(target, routerOutlet);
    });
});

