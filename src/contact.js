function contact() {
    let content = document.querySelector("#content");
    let contactHeader = document.createElement("h1");
    let dominic = document.createElement("h2");
    let antonio = document.createElement("h2");

    content.innerHTML = "";
    contactHeader.innerHTML = "Contact";
    dominic.innerHTML = "0345-8765643 -Dominic Dicoco";
    antonio.innerHTML = "0344-9873134 -Antonio Margareti";

    content.appendChild(contactHeader);
    content.appendChild(dominic);
    content.appendChild(antonio);
}

export { contact }