import { createProj, getProjs } from "./project.js";
import { createTodo } from "./todo.js";
import { loadProjects } from "./sidebar.js";
import { loadTodos } from "./mainContent.js";
import "../stylesheets/header.css";
import "../stylesheets/form.css";

const header = document.querySelector(".container header");
const heading = document.createElement("h1");
const buttonContainer = document.createElement("div");

const loadCurrProjNameHeading = (projName) => {
  heading.textContent = projName;
  header.insertBefore(heading, header.firstChild);
}

const createNewBtn = (btnText) => {
  const button = document.createElement("button");
  button.textContent = btnText;
  buttonContainer.appendChild(button);
  header.appendChild(buttonContainer);
  return button;
}

const newProjectForm = () => {
  const projDialog = document.querySelector(".new-proj-dialog");
  const projForm = document.querySelector(".new-proj-dialog form");
  const projName = document.querySelector("#new-proj-name");
  const createBtn = document.querySelector(".new-proj-dialog form .create-btn");
  const cancelBtn = document.querySelector(".new-proj-dialog form .cancel-btn");

  const newProjectBtn = createNewBtn("New Project");

  newProjectBtn.addEventListener("click", () => {
    projDialog.showModal();
  });

  createBtn.addEventListener("click", (event) => {
    if(projForm.checkValidity()) {
      event.preventDefault();
      createProj(projName.value);
      loadProjects();
      loadProjectOptions();
      projForm.reset();
      projDialog.close();
    }
  });

  cancelBtn.addEventListener("click", (event) => {
    event.preventDefault();
    projDialog.close();
  });
}

const newTodoForm = () => {
  const todoDialog = document.querySelector(".new-todo-dialog");
  const todoForm = document.querySelector(".new-todo-dialog form");
  const createBtn = document.querySelector(".new-todo-dialog form .create-btn");
  const cancelBtn = document.querySelector(".new-todo-dialog form .cancel-btn");

  const newTodoBtn = createNewBtn("New Todo");

  const title = document.querySelector("#title");
  const description = document.querySelector("#description");
  const dueDate = document.querySelector("#due-date");
  const priority = document.querySelector("#priority");
  const notes = document.querySelector("#notes");
  const check = document.querySelector("#check");
  const projName = document.querySelector("#proj-name");

  newTodoBtn.addEventListener("click", () => {
    todoDialog.showModal();
  });

  createBtn.addEventListener("click", (event) => {
    if(todoForm.checkValidity()) {
      event.preventDefault();
      createTodo(title.value, description.value, dueDate.value, priority.value, notes.value, check.checked, projName.value);
      loadTodos(projName.value);
      todoForm.reset();
      todoDialog.close();
    }
  });

  cancelBtn.addEventListener("click", (event) => {
    event.preventDefault();
    todoDialog.close();
  });
}

const loadProjectOptions = () => {  
  const projName = document.querySelector("#proj-name");
  projName.replaceChildren();
  const projArr = getProjs();
  projArr.forEach(proj => {
    const currOption = document.createElement("option");
    currOption.value = proj.projName;
    currOption.text = proj.projName;
    projName.add(currOption, null);
  });
}

export { loadCurrProjNameHeading, newProjectForm, newTodoForm, loadProjectOptions };