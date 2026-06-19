function menu() {
    let content = document.querySelector("#content");
    let menuHeader = document.createElement("h1");
    let pizzas = document.createElement("h2");
    let lasagnes = document.createElement("h2");

    content.innerHTML = "";
    menuHeader.innerHTML = "MENU";
    pizzas.innerHTML = "PIZZAS";
    lasagnes.innerHTML = "LASAGNES";

    content.appendChild(menuHeader);
    content.appendChild(pizzas);
    content.appendChild(lasagnes);

}

export { menu };