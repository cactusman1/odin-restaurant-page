import {homePage} from "./home.js";
import {menu} from "./menu.js";
import {contact} from "./contact.js"
import "./styles.css"

homePage();

const homeButton = document.querySelector(".home");
homeButton.addEventListener("click", homePage)

const menuButton = document.querySelector(".menu");
menuButton.addEventListener("click", menu);

const contactButton = document.querySelector(".contact");
contactButton.addEventListener("click", contact)
