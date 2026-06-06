import { getTodos } from "./project.js";
import { loadCurrProjNameHeading } from "./header.js";

const mainContent = document.querySelector(".main-content");

const loadTodos = (projName) => {
  mainContent.replaceChildren();
  const currTodos = getTodos(projName);
  loadCurrProjNameHeading(projName);

  currTodos.forEach(todo => {
    const todoContainer = document.createElement("div");
    const title = document.createElement("h2");
    const description = document.createElement("p");
    const dueDate = document.createElement("p");
    const priority = document.createElement("p");
    const notes = document.createElement("p");
    const check = document.createElement("p");

    title.textContent = todo.title;
    description.textContent = todo.description;
    dueDate.textContent = todo.dueDate;
    priority.textContent = todo.priority;
    notes.textContent = todo.notes;
    check.textContent = todo.check;

    todoContainer.append(title, description, dueDate, priority, notes, check);
    mainContent.append(todoContainer);
  });
}

export { loadTodos };