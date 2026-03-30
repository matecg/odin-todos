import ProjectDisplay from "./project/ProjectDisplay.js";
import AddProject from "./project/AddProject.js";
import { loadProjects, saveProjects } from "./project/projectLoader.js";
import Project from "./project/project.js";
import Todo from "./todo/todo.js";

const projects = initProjects();
const projDialog = AddProject(onAddProject);
document.body.appendChild(projDialog);
document.querySelector(".add-proj").addEventListener('click', () => {
    projDialog.showModal();
});

// updateProjectsDisplay();

function initProjects() {
    const projects = loadProjects();
    updateProjectsDisplay(projects, onAddTodo)
    return projects;
}

function onAddProject(formData) {
    const data = {}
    for (const [key, value] of formData) {
        data[key] = value
    }
    projects.push(new Project(data.title, data.description, data["proj-color"]));
    saveProjects(projects);
    updateProjectsDisplay(projects, onAddTodo);
    projDialog.close();
}

function onAddTodo(formData) {
    const data = {}
    for (const [key, value] of formData) {
        data[key] = value
    }
    const project = projects.find(prj => prj.id === data.projectId);
    
    project.addTodo(
        new Todo(data.title, data.dueDate, data.description, data.priority));
    saveProjects(projects);
    updateProjectsDisplay(projects, onAddTodo);
}

function updateProjectsDisplay(projects, onAddTodo) {
    const projectsContainer = document.querySelector(".projects");
    projectsContainer.replaceChildren();
    projectsContainer.appendChild(ProjectDisplay(projects, onAddTodo));
}

