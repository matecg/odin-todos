import { ProjectDisplay } from "./project/ProjectDisplay.js";
import { loadProjects } from "./project/projectLoader.js";

const addProjectBtn = document.querySelector(".add-proj");
const projectsContainer = document.querySelector(".projects");
const projects = loadProjects();
const projectsDom = ProjectDisplay(projects);
projectsContainer.appendChild(projectsDom);
addProjectBtn.addEventListener('click', () => console.log("TODO!"));
