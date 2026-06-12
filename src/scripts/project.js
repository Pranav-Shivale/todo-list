import { removeProjTodos } from "./todo.js";
import { setLocalStorageProj, getLocalStorageProjs } from "./localStorage.js";

let projArr = getLocalStorageProjs();

class Project {
  todos = [];
  constructor(projName) {
    this.projName = projName;
  }
}

const createProj = (projName) => {
  const currProj = new Project(projName);
  projArr.push(currProj);
  setLocalStorageProj(JSON.stringify(projArr));
  console.log(projArr);
};

const deleteProj = (projName) => {
  if(projArr.length < 2) return;
  const index = projArr.findIndex(proj => proj.projName === projName);
  projArr.splice(index, 1);
  removeProjTodos(projName);
  setLocalStorageProj(JSON.stringify(projArr));
  console.log(projArr);
}

const getProjs = () => {
  console.log(projArr);
  const localStorageProjArr = getLocalStorageProjs();
  console.log("Local Storage Project Array", localStorageProjArr);
  return localStorageProjArr;
}

const getTodos = (projName) => {
  const localStorageProjArr = getLocalStorageProjs();
  const index = localStorageProjArr.findIndex(proj => proj.projName === projName);
  console.log("Local Storage Todo Array", localStorageProjArr[index].todos);
  return localStorageProjArr[index].todos;
}

const addTodo = (todo, projName) => {
  const index = projArr.findIndex(proj => proj.projName === projName);
  projArr[index].todos.push(todo);
  setLocalStorageProj(JSON.stringify(projArr));
  console.log(projArr);
}

const removeTodo = (title, projName) => {
  const projIndex = projArr.findIndex(proj => proj.projName === projName);
  const todoIndex = projArr[projIndex].todos.findIndex(todo => todo.title === title);
  projArr[projIndex].todos.splice(todoIndex, 1);
  setLocalStorageProj(JSON.stringify(projArr));
  console.log(projArr);
}

const checkProjTodo = (title, projName) => {
  const projIndex = projArr.findIndex(proj => proj.projName === projName);
  const todoIndex = projArr[projIndex].todos.findIndex(todo => todo.title === title);
  const currTodo = projArr[projIndex].todos[todoIndex];
  console.log("Proj index ",projIndex, "Todo index" ,todoIndex, "current todo",currTodo);
  console.log(currTodo);
  currTodo[check] === false ? currTodo[check] = true : currTodo[check] = false;
  setLocalStorageProj(JSON.stringify(projArr));
}

export { createProj, deleteProj, getProjs, getTodos, addTodo, removeTodo, checkProjTodo }; 