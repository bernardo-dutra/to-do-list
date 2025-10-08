// src/home.js
import restaurantImage from "../odin.png"; // Vamos adicionar uma imagem para o restaurante

// Atualiza o título do ambiente
export function updateEnvTitle(env, container) {
  const envTitle = document.createElement("h2");
  envTitle.textContent = `Ambiente Selecionado: ${env.name}`;
  container.appendChild(envTitle);
}

// Atualiza a lista de tarefas
export function updateTodoList(env, container) {
  const todoList = document.createElement("ul");
  todoList.classList.add("todo-list");

  if (env.todos && env.todos.length > 0) {
    env.todos.forEach((todo, index) => {
      const todoItem = document.createElement("li");
      todoItem.textContent = todo;

      // Botão para remover tarefa
      const deleteTodoButton = document.createElement("button");
      deleteTodoButton.textContent = "X";
      deleteTodoButton.classList.add("delete-todo-button");
      deleteTodoButton.addEventListener("click", () => {
        env.todos.splice(index, 1);
        saveEnvsToLocalStorage();
        updateHomeContent(env);
      });

      todoItem.appendChild(deleteTodoButton);
      todoList.appendChild(todoItem);
    });
  } else {
    const noTodosMessage = document.createElement("p");
    noTodosMessage.textContent = "Nenhuma tarefa adicionada.";
    container.appendChild(noTodosMessage);
  }

  container.appendChild(todoList);
}

// Cria o formulário para adicionar novas tarefas
export function createAddTodoForm(env, container) {
  const addTodoForm = document.createElement("form");
  addTodoForm.classList.add("add-todo-form");

  const todoInput = document.createElement("input");
  todoInput.type = "text";
  todoInput.placeholder = "Nova tarefa";
  todoInput.required = true;

  const addTodoButton = document.createElement("button");
  addTodoButton.type = "submit";
  addTodoButton.textContent = "Adicionar Tarefa";

  addTodoForm.appendChild(todoInput);
  addTodoForm.appendChild(addTodoButton);
  container.appendChild(addTodoForm);

  // Evento para adicionar nova tarefa
  addTodoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTodo = todoInput.value.trim();
    if (newTodo) {
      env.todos = env.todos || [];
      env.todos.push(newTodo);
      saveEnvsToLocalStorage();
      updateHomeContent(env);
    }
  });
}

// Função principal para atualizar o conteúdo da home
export function updateHomeContent(env) {
  const pageContentDiv = document.getElementsByClassName("page-content")[0];
  pageContentDiv.innerHTML = ""; // Limpa o conteúdo atual
  pageContentDiv.classList.add("home-content");

  updateEnvTitle(env, pageContentDiv); // Atualiza o título
  updateTodoList(env, pageContentDiv); // Atualiza a lista de tarefas
  createAddTodoForm(env, pageContentDiv); // Cria o formulário para adicionar tarefas
}

// Função para salvar os ambientes no localStorage
export function saveEnvsToLocalStorage() {
  const envs = JSON.parse(localStorage.getItem("envs")) || [];
  localStorage.setItem("envs", JSON.stringify(envs));
}

export function createHomePage() {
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
