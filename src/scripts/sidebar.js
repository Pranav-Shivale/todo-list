import "../stylesheets/styles.css";
import { getProjs, createProj, deleteProj } from "./project.js";
import { loadTodos } from "./mainContent.js";
import { loadCurrProjNameHeading, loadProjectOptions } from "./header.js";
import "../stylesheets/sidebar.css";

const sidebar = document.querySelector(".sidebar");

const emptySidebar = () => {
  sidebar.replaceChildren();
}

const loadHeading = () => {
  const heading = document.createElement("h1");
  const divider = document.createElement("hr");
  heading.textContent = "Projects";
  sidebar.appendChild(heading);
  sidebar.appendChild(divider);
}

const createDefaultProject = () => {
  createProj("Default");
  loadCurrProjNameHeading("Default");
}

const loadProjects = () => {
  emptySidebar();
  loadHeading();
  const projectsContainer = document.createElement("nav");
  const projNameList = document.createElement("ul");
  const projArr = getProjs();

  projArr.forEach((proj) => {
    const projNameLi = document.createElement("li");
    const projName = document.createElement("a");
    projName.textContent = proj.projName;

    projName.addEventListener("click", () => {
      loadCurrProjNameHeading(proj.projName);
      loadTodos(proj.projName);
    });

    const removeProjBtn = removeProj(proj.projName);

    projNameLi.appendChild(projName);
    projNameLi.appendChild(removeProjBtn);
    projNameList.appendChild(projNameLi);
  });

  projectsContainer.appendChild(projNameList);
  sidebar.appendChild(projectsContainer);
}

const removeProj = (projName) => {
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Delete";
  removeBtn.addEventListener("click", () => {
    deleteProj(projName);
    loadProjects();
    loadTodoAfterRemoveProj();
    loadProjectOptions();
  });
  return removeBtn;
}

const loadTodoAfterRemoveProj = () => {
  const projArr = getProjs();
  loadTodos(projArr[0].projName); 
  // The first element of projArr 
  // will never get deleted so load
  // its todos after removing a project
}

export { createDefaultProject, loadProjects };  