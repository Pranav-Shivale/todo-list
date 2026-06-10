import { addTodo, removeTodo } from "./project.js";

let todoArr = [];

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
  todoArr.push(currTodo);
  console.log(todoArr);
  addTodo(currTodo, projName);
}

const checkTodo = (title, projName) => {
  const index = todoArr.findIndex(todo => todo.title === title);
  const currTodo = todoArr[index];
  currTodo["check"] === false ? currTodo["check"] = true : currTodo["check"] = false;
} 
 
const deleteTodo = (title, projName) => {
  const index = todoArr.findIndex(todo => todo.title === title);
  todoArr.splice(index, 1);
  removeTodo(title, projName);
  console.log(todoArr);
}

const removeProjTodos = (projName) => {
  for(let i = todoArr.length - 1; i >= 0; i--) {
    if(todoArr[i].projName === projName) {
      todoArr.splice(i, 1);
    }
  }
  console.log("Todo arr delete: " ,todoArr);
}

export { createTodo, checkTodo, deleteTodo, removeProjTodos };