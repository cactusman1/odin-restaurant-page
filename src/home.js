function homePage(){
    let content = document.querySelector("#content");
    let RestaurantName = document.createElement("h1");
    let tagLine = document.createElement("p");
    let location = document.createElement("p");

    content.innerHTML = "";
    RestaurantName.innerHTML = "Mama mia pizzeria";
    tagLine.innerHTML = "Allow us the opportunity to molest your taste buds";
    location.innerHTML = "Ristorante Bella Sicilia<br>Via Vittorio Emanuele, 452<br> 90134 Palermo PA<br> Italy";


    content.appendChild(RestaurantName);
    content.appendChild(tagLine);
    content.appendChild(location);
}
export {homePage};