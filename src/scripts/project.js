import { removeProjTodos } from "./todo.js";

let projArr = [];

class Project {
  todos = [];
  constructor(projName) {
    this.projName = projName;
  }
}

const createProj = (projName) => {
  const currProj = new Project(projName);
  projArr.push(currProj);
  console.log(projArr);
};

const deleteProj = (projName) => {
  if(projArr.length < 2) return;
  const index = projArr.findIndex(proj => proj.projName === projName);
  projArr.splice(index, 1);
  removeProjTodos(projName);
  console.log(projArr);
}

const getProjs = () => {
  console.log(projArr);
  return projArr;
}

const getTodos = (projName) => {
  const index = projArr.findIndex(proj => proj.projName === projName);
  console.log(projArr[index].todos);
  return projArr[index].todos;
}

const addTodo = (todo, projName) => {
  const index = projArr.findIndex(proj => proj.projName === projName);
  projArr[index].todos.push(todo);
  console.log(projArr);
}

const removeTodo = (title, projName) => {
  const projIndex = projArr.findIndex(proj => proj.projName === projName);
  const todoIndex = projArr[projIndex].todos.findIndex(todo => todo.title === title);
  projArr[projIndex].todos.splice(todoIndex, 1);
  console.log(projArr);
}

export { createProj, deleteProj, getProjs, getTodos, addTodo, removeTodo }; 