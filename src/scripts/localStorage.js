const setLocalStorageTodo = (todoArr) => {
  localStorage.setItem("todoArr", todoArr);
}

const setLocalStorageProj = (projArr) => {
  localStorage.setItem("projArr", projArr);
}

const getLocalStorageProjs = () => {
  if(localStorage.getItem("projArr")) {
    const projArr = JSON.parse(localStorage.getItem("projArr"));
    return projArr;
  } else return [];
}

const getLocalStorageTodos = () => {
  if(localStorage.getItem("todoArr")) {
    const todoArr = JSON.parse(localStorage.getItem("todoArr"));
    return todoArr;
  } else return [];
}

export { setLocalStorageTodo, setLocalStorageProj, getLocalStorageProjs, getLocalStorageTodos };