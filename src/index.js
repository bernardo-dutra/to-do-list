import "./styles.css";
import { createHomePage } from "./home.js";
import { createMenuPage } from "./cardapio.js";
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

function LoadPage(page) {
  const pageContentDiv = document.getElementsByClassName("page-content")[0];
  pageContentDiv.innerHTML = "";
  pageContentDiv.appendChild(page());
}


document.addEventListener("DOMContentLoaded", () => {
  initializePage();
  LoadPage(createHomePage);
});

