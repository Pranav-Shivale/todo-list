import "../stylesheets/styles.css";
import { getProjs, createProj } from "./project.js";
import { loadTodos } from "./mainContent.js";
import { loadCurrProjNameHeading } from "./header.js";

const sidebar = document.querySelector(".sidebar");

const emptySidebar = () => {
  sidebar.replaceChildren();
}

const loadHeading = () => {
  const heading = document.createElement("h1");
  heading.textContent = "Projects";
  sidebar.appendChild(heading);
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
    projNameLi.appendChild(projName);
    projNameList.appendChild(projNameLi);
  });

  projectsContainer.appendChild(projNameList);
  sidebar.appendChild(projectsContainer);
}

export { createDefaultProject, loadProjects };  