import ProjectDisplay from "./project/ProjectDisplay.js";
import AddProject from "./project/AddProject.js";
import { loadProjects, saveProjects } from "./project/projectLoader.js";
import Project from "./project/project.js";
import Todo from "./todo/todo.js";
import "./reset.css";
import "./styles.css";

const projects = initProjects();
const projDialog = AddProject(onAddProject);
document.body.appendChild(projDialog);
document.querySelector(".add-proj").addEventListener('click', () => {
    projDialog.showModal();
});

// Wipe everything
// saveProjects([]);

function initProjects() {
    const projects = loadProjects();
    updateProjectsDisplay(projects);
    return projects;
}

function updateProjectsDisplay(projects) {
    const projectsContainer = document.querySelector(".projects");
    projectsContainer.replaceChildren();
    projectsContainer.appendChild(ProjectDisplay(projects, onAddTodo, onTodoDone));
}

function onAddProject(formData) {
    const data = {}
    for (const [key, value] of formData) {
        data[key] = value
    }
    projects.push(new Project(data.title, data["proj-color"], data.description));
    saveProjects(projects);
    updateProjectsDisplay(projects);
    projDialog.close();
}

function onAddTodo(formData) {
    const data = {}
    for (const [key, value] of formData) {
        data[key] = value
    }
    const project = projects.find(prj => prj.id === data.projectId);
    
    project.addTodo(
        new Todo(data.title, data['due-date'], data.description, data.priority));
    saveProjects(projects);
    updateProjectsDisplay(projects);
}

function onTodoDone(todoId) {
    projects.forEach(prj => prj.todos.forEach(td => {
        if (td.id === todoId) td.toggleDone();
    }))
    saveProjects(projects);
}
