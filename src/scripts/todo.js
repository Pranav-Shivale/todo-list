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

const updateTodo = (title, propName, propValue) => {
  const index = todoArr.findIndex(todo => todo.title === title);
  const currTodo = todoArr[index];
  currTodo[propName] = propValue;
  console.log(todoArr);
} 
 
const deleteTodo = (title) => {
  const index = todoArr.findIndex(todo => todo.title === title);
  const projName = todoArr[index].projName;
  todoArr.splice(index, 1);
  removeTodo(title, projName);
  console.log(todoArr);
}

export { createTodo, updateTodo, deleteTodo };