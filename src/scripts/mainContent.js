import { getTodos } from "./project.js";
import { checkTodo, deleteTodo } from "./todo.js";
import { loadCurrProjNameHeading } from "./header.js";
import "../stylesheets/mainContent.css";

const mainContent = document.querySelector(".main-content");

const loadTodos = (projName) => {
  mainContent.replaceChildren();
  const currTodos = getTodos(projName);
  loadCurrProjNameHeading(projName);

  currTodos.forEach(todo => {
    const todoContainer = document.createElement("div");

    const title = document.createElement("h2");
    const dueDate = document.createElement("p");
    const description = document.createElement("p");
    const notes = document.createElement("p");
    
    title.textContent = todo.title;
    dueDate.textContent = "Due date: " + todo.dueDate;
    description.textContent = "Description: " + todo.description;
    notes.textContent = "Notes: " + todo.notes;

    const completeTodoBtn = completeTodo(todo);
    const removeTodoBtn = removeTodo(todo.title, projName);

    completeTodoStyle(todo, todoContainer);
    priorityTodoStyle(todo, todoContainer);

    todoContainer.append(title, dueDate, description, notes, completeTodoBtn, removeTodoBtn);
    mainContent.append(todoContainer);
  });
}

const completeTodo = (todo) => {
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Mark as complete";
  completeBtn.addEventListener("click", () => {
    checkTodo(todo.title, todo.projName);
    loadTodos(todo.projName);
  });
  return completeBtn;
}

const priorityTodoStyle = (todo, todoContainer) => {
  if(todo.priority === "low") todoContainer.classList.add("priority-low");
  else if(todo.priority === "medium") todoContainer.classList.add("priority-medium");
  else todoContainer.classList.add("priority-high");
}

const completeTodoStyle = (todo, todoContainer) => {
  todo.check === true ? todoContainer.classList.add("complete-todo") : todoContainer.classList.add("incomplete-todo");
}

const removeTodo = (title, projName) => {
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Delete";
  removeBtn.addEventListener("click", () => {
    deleteTodo(title, projName);
    loadTodos(projName);
  });
  return removeBtn;
}

export { loadTodos };