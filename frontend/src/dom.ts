import { newDreamHandler } from "./handlers/cards.handler";
import { Dream } from "./models/dream.interface";
export function createMessage(message: string, title: string) {
  const html = `<div class="container">
  <div class="row justify-content-center m-5 p-5">
  <div class="card text-center">
  <div class="card-header">
   ⚠️Warning
  </div>
  <div class="card-body">
    <h5 class="card-title">${title}</h5>
    <p class="card-text">${message}</p>
  </div>
  <div class="card-footer text-body-secondary">
   ${new Date().toLocaleDateString()}
  </div>
</div>
</div>
</div>`;
  return html;
}
export function createHome() {
  const html = `s<main>
            <h1 class="visually-hidden">Heroes examples</h1>

            <div class="px-4 py-5 my-5 text-center">
                            <img class="d-block mx-auto mb-4" src="./assets/apple-touch-icon.png" alt="" width="72"
                    height="57">
                <h1 class="display-5 fw-bold">Dream carcher</h1>
                <h2>🌙 Cazador de Sueños - Recolector de Pesadillas</h2>
                <div class="col-lg-6 mx-auto">
                    <p class="lead mb-4">

                        Una aplicación mágica donde los usuarios pueden registrar sus sueños, los cuales son analizados
                        y
                        clasificados automáticamente como sueños lúcidos, pesadillas, abstractos o felices. También se
                        calcula un nivel de "peligrosidad onírica".</p>
                    <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
                        <button type="button" class="btn btn-primary btn-lg px-4 gap-3"
                            id="register-button">Register</button>
                        <button type="button" class="btn btn-outline-secondary btn-lg px-4"
                            id="login-button">Login</button>
                    </div>
                </div>
            </div>
        </main>`;
  return html;

}
export function createCards(dreams: Dream[]) {
const reversed=dreams.toReversed();
  let html = `<div class="container w-75">
    <div class="row w-100">
    <button type="button" class="btn btn-outline-primary p-5" id="button-new-dream">
    New Dream 🌙​
    </button>
    </div>
    <div class="row row-cols-1 row-cols-md-2 g-4">`;
  reversed.forEach(dream => {
    html += `<div class="col">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">${dream.title} id:${dream.id} user-id: ${dream.user_id}</h5>
        <p class="card-text">${dream.content}</p>
        <span class="badge text-bg-secondary">type: ${dream.dream_type}</span>
        <span class="badge text-bg-secondary">level: ${dream.danger_level}</span>
        <span class="badge text-bg-danger span-delete" id="${dream.id}">Eliminar </span>

      </div>
    </div>
  </div>
  `;
  })

  html += `</div></div>`;
    return html;
}
export function createForm(operation: "register" | "login"): string {
  const html = `<main class="form-signin container w-50">
  <form id="${operation}-submit">
   <img class="d-block mx-auto mb-4" src="./assets/apple-touch-icon.png" alt="" width="72"
                    height="57">
    <h1 class="h3 mb-3 fw-normal">Please ${operation}</h1>

    <div class="form-floating">
      <input type="text" class="form-control" id="floatingUsername" placeholder="username">
      <label for="floatingUsername">Username</label>
    </div>
    <div class="form-floating">
      <input type="password" class="form-control" id="floatingPassword" placeholder="password">
      <label for="floatingPassword">Password</label>
    </div>

  
    </div>
    <button class="w-100 btn btn-lg btn-primary" type="submit">${operation.toUpperCase()}</button>
    <p class="mt-5 mb-3 text-muted">&copy; 2025</p>
  </form>
</main>`;
  return html;
}
export function changeLogInOut(showLogout: boolean = true) {


  if (showLogout) {

    document.querySelector("#li-login")?.classList.add("d-none");
    document.querySelector("#li-register")?.classList.add("d-none");
    document.querySelector("#li-logout")?.classList.remove("d-none");

    document.querySelector("#register-button")?.classList.add("d-none");
    document.querySelector("#login-button")?.classList.add("d-none");

  } else {

    document.querySelector("#li-login")?.classList.remove("d-none");
    document.querySelector("#li-register")?.classList.remove("d-none");
    document.querySelector("#li-logout")?.classList.add("d-none");

    document.querySelector("#register-button")?.classList.remove("d-none");
    document.querySelector("#login-button")?.classList.remove("d-none");
  }


}
function createFormDream() {
  const html = `<form id="form-dream">
  <div class="mb-3">
  <label for="txtTitle" class="form-label">title</label>
  <input type="text" class="form-control" id="txtTitle" placeholder="title">
</div>
<div class="mb-3">
  <label for="txtContent" class="form-label">content</label>
  <textarea class="form-control" id="txtContent" rows="3"></textarea>
</div>
 <button type="submit" class="btn btn-primary mb-3"> upload dream </button>
<form>
`;
  return html;
}


export function showHome(routerOutlet: HTMLDivElement, showLogin: boolean = true) {
  routerOutlet.innerHTML = "";
  routerOutlet.innerHTML = createHome();
  if (!showLogin) {
    changeLogInOut(true);// for default shows login and register so changes

  }
}
export function showCards(routerOutlet: HTMLDivElement, dreams: Dream[]) {
  routerOutlet.innerHTML = "";
  routerOutlet.innerHTML = createCards(dreams);
}
export function showForm(routerOutlet: HTMLDivElement, operation: "register" | "login" | "dream") {
  console.log("show form")
  routerOutlet.innerHTML = "";
  if (operation == "dream") {
    routerOutlet.innerHTML = createFormDream();
    return;
  }
  routerOutlet.innerHTML = createForm(operation);

}
export function showMessage(routerOutlet: HTMLDivElement, message: string, title: string) {
  routerOutlet.innerHTML = "";
  routerOutlet.innerHTML = createMessage(message, title);

}
