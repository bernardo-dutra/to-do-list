import "./styles.css";
import restaurantImage from "../odin.png"; // Vamos adicionar uma imagem para o restaurante
import { LateralBar } from "./lateralBar.js";


function initializePage() {
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "";

  const lateralBar = LateralBar();
  const pageContent = document.createElement("div");
  pageContent.classList.add("page-content");

  contentDiv.appendChild(lateralBar);
  contentDiv.appendChild(pageContent);
}

function startPageContent() {
  const homeDiv = document.createElement("div");
  homeDiv.classList.add("home-content");

  const title = document.createElement("h2");
  title.textContent = "TODO LIST";

  const image = document.createElement("img");
  image.src = restaurantImage;
  image.alt = "Interior do Restaurante Sabor Divino";
  image.classList.add("main-image");

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "Bem-vindo ao meu to-do list! Aqui você pode organizar suas tarefas diárias de forma simples e eficiente.";


  homeDiv.appendChild(title);
  homeDiv.appendChild(image);
  homeDiv.appendChild(paragraph);

  return homeDiv;
}

function LoadPage(page) {
  const pageContentDiv = document.getElementsByClassName("page-content")[0];
  pageContentDiv.innerHTML = "";
  pageContentDiv.appendChild(page());
}


document.addEventListener("DOMContentLoaded", () => {
  initializePage();
  LoadPage(startPageContent);
  console.log("DOM fully loaded and parsed");
});

