import ProjectDisplay from "./project/ProjectDisplay.js";
import AddProject from "./project/AddProject.js";
import { loadProjects } from "./project/projectLoader.js";

const projDialog = AddProject(onAddProject);
document.body.appendChild(projDialog);
const addProjectBtn = document.querySelector(".add-proj");
const projectsContainer = document.querySelector(".projects");
const projects = loadProjects();
const projectsDom = ProjectDisplay(projects);
projectsContainer.appendChild(projectsDom);
addProjectBtn.addEventListener('click', () => {
    projDialog.showModal();
});

function onAddProject(data) {
    for (const [key, value] of data) {
        console.log(`${key}: ${value}\n`);
    }
    console.log("Saving data to local storage...");
    projDialog.close();
}