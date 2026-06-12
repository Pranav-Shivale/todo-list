import { createDefaultProject, loadProjects } from "./sidebar.js"
import { newProjectForm, newTodoForm, loadProjectOptions } from "./header.js";
import { loadTodos } from "./mainContent.js";
import { getLocalStorageProjs, getLocalStorageTodos } from "./localStorage.js";

if(!localStorage.getItem("projArr")) {
  createDefaultProject();
  loadTodos("Default");
} else {
  const localStorageProjArr = getLocalStorageProjs();
  const currProj = localStorageProjArr[0];
  const currProjName = currProj.projName;
  loadTodos(currProjName);
}

loadProjects();
newProjectForm();
newTodoForm();
loadProjectOptions();