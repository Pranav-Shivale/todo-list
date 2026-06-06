import { createDefaultProject, loadProjects } from "./sidebar.js"
import { newProjectForm, newTodoForm, loadProjectOptions } from "./header.js";
import { loadTodos } from "./mainContent.js";

createDefaultProject();
loadTodos("Default");
loadProjects();
newProjectForm();
newTodoForm();
loadProjectOptions();