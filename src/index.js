import { ProjectsDom } from "./project/projectDOM.js";
import { loadProjects } from "./project/projectLoader.js";

const projectsContainer = document.querySelector(".projects");
const projects = loadProjects();
const projectsDom = ProjectsDom(projects);
projectsContainer.appendChild(projectsDom);
