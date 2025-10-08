import { updateHomeContent, saveEnvsToLocalStorage } from "./home.js";

export function LateralBar() {
  const envs = JSON.parse(localStorage.getItem("envs")) || [
    { name: "Ambiente 1", todos: [] },
    { name: "Ambiente 2", todos: [] },
    { name: "Ambiente 3", todos: [] },
  ];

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

      const envNameSpan = document.createElement("span");
      envNameSpan.textContent = env.name;
      envDiv.appendChild(envNameSpan);

      const deleteEnvButton = document.createElement("button");
      deleteEnvButton.textContent = "X";
      deleteEnvButton.classList.add("delete-env-button");
      envDiv.appendChild(deleteEnvButton);

      // Evento para deletar ambiente
      deleteEnvButton.addEventListener("click", () => {
        envs.splice(index, 1);
        localStorage.setItem("envs", JSON.stringify(envs));
        lateralBarDiv.replaceWith(LateralBar());
      });

      // Evento para selecionar ambiente
      envDiv.addEventListener("click", () => {
        updateHomeContent(env);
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