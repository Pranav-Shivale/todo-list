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
  const index = projArr.findIndex(proj => proj.projName === projName);
  console.log(index);
  projArr.splice(index, 1);
  console.log(projArr);
}

const getTodos = (projName) => {
  const index = projArr.findIndex(proj => proj.projName === projName);
  console.log(projArr[index].todos);
}

const addTodo = (todo, projName) => {
  const index = projArr.findIndex(proj => proj.projName === projName);
  projArr[index].todos.push(todo);
  console.log(projArr);
}

export { createProj, deleteProj, getTodos, addTodo };