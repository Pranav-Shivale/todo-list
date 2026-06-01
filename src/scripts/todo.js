import { addTodo } from "./project.js";

class Todo {
  constructor(title, description, dueDate, priority, notes, check, projName) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
    this.check = check;
    this.projName = projName; 
  }
}

const createTodo = (title, description, dueDate, priority, notes, check, projName) => {
  const currTodo = new Todo(title, description, dueDate, priority, notes, check, projName);
  addTodo(currTodo, projName);
}

export { createTodo };