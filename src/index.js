import ProjectDisplay from "./project/ProjectDisplay.js";
import AddProject from "./project/AddProject.js";
import { loadProjects } from "./project/projectLoader.js";
import Project from "./project/project.js";
import Todo from "./todo/todo.js";

const projects = loadProjects();
const projDialog = AddProject(onAddProject);
document.body.appendChild(projDialog);
document.querySelector(".add-proj").addEventListener('click', () => {
    projDialog.showModal();
});
updateProjectsDisplay();

function onAddProject(formData) {
    const data = {}
    for (const [key, value] of formData) {
        data[key] = value
    }
    projects.push(new Project(data.title, data.description, data["proj-color"]));
    updateProjectsDisplay();
    projDialog.close();
}

function updateProjectsDisplay() {
    const projectsContainer = document.querySelector(".projects");
    projectsContainer.replaceChildren();
    projectsContainer.appendChild(ProjectDisplay(projects));
}

const todo = new Todo("Do the dishes", new Date(2026, 6), null, 2);
console.log(todo);
console.log(todo.toSaveString());
console.log(Todo.createTodo(todo.toSaveString()));