import initialEnvs from './envs.json';
import { updateHomeContent, startPageContent, toDoList } from "./home.js";

function change_name(env, envs) {
  const newName = prompt("Digite o novo nome do ambiente:");
  if (newName) {
    env.name = newName; // Atualiza o nome no objeto
    localStorage.setItem("envs", JSON.stringify(envs)); // Atualiza o localStorage com o array completo
    return true;
  }
  return false;
}


// Função para carregar os ambientes do localStorage ou usar o JSON inicial
function loadEnvs() {
  const storedEnvs = localStorage.getItem("envs");
  if (storedEnvs) {
    return JSON.parse(storedEnvs); // Retorna os ambientes do localStorage
  } else {
    // Se não houver dados no localStorage, usa o JSON inicial
    localStorage.setItem("envs", JSON.stringify(initialEnvs));
    return initialEnvs;
  }
}

// Função para salvar os ambientes no localStorage
function saveEnvs(envs) {
  localStorage.setItem("envs", JSON.stringify(envs));
}


export function LateralBar() {
  const envs = loadEnvs();

  const lateralBarDiv = document.createElement("div");
  lateralBarDiv.classList.add("lateral-bar");

  const createEnvButton = document.createElement("button");
  createEnvButton.textContent = "Criar Ambiente";
  createEnvButton.id = "create-env";
  lateralBarDiv.appendChild(createEnvButton);

  if (envs.length === 0) {
    const noEnvMessage = document.createElement("p");
    noEnvMessage.textContent = "Nenhum ambiente criado. Crie um novo ambiente.";
    lateralBarDiv.appendChild(noEnvMessage);
  } else {
    envs.forEach((env, index) => {
      const envDiv = document.createElement("div");
      envDiv.classList.add("list-env");
      envDiv.dataset.index = index;

      const envNameH = document.createElement("h3");
      envNameH.textContent = env.name;
      envDiv.appendChild(envNameH);


      const buttons_div = document.createElement("div");
      buttons_div.classList.add("buttons-div");
      const renameEnvButton = document.createElement("button");
      renameEnvButton.textContent = "✏️";
      renameEnvButton.classList.add("rename-env-button");
      buttons_div.appendChild(renameEnvButton);

      const deleteEnvButton = document.createElement("button");
      deleteEnvButton.textContent = "X";
      deleteEnvButton.classList.add("delete-env-button");
      buttons_div.appendChild(deleteEnvButton);

      envDiv.appendChild(buttons_div);



      // Evento para deletar ambiente
      deleteEnvButton.addEventListener("click", (e) => {
        e.stopPropagation();
        envs.splice(index, 1);
        saveEnvs(envs);
        updateHomeContent(startPageContent());
        lateralBarDiv.replaceWith(LateralBar());
      });

      // Evento para renomear ambiente
      renameEnvButton.addEventListener("click", (e) => {
        e.stopPropagation();
        if (change_name(env, envs)) {
          saveEnvs(envs);
          lateralBarDiv.replaceWith(LateralBar());
          updateHomeContent(toDoList(env));
        }
      });
      // Evento para selecionar ambiente
      envDiv.addEventListener("click", () => {
        updateHomeContent(toDoList(env));
      });

      lateralBarDiv.appendChild(envDiv);
    });
  }
  // Evento para criar novo ambiente
  createEnvButton.addEventListener("click", () => {
    const newEnv = { name: `Ambiente ${envs.length + 1}`, todos: [] };
    envs.push(newEnv);
    localStorage.setItem("envs", JSON.stringify(envs));
    lateralBarDiv.replaceWith(LateralBar());
  });

  return lateralBarDiv;
}