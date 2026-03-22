import Project from "./project.js";

export function loadProjects() {
    const projects = [];
    const savedProjects = localStorage.getItem("projects");
    if (!savedProjects) {
        const defaultProj = new Project("default");
        projects.push(defaultProj);
        return projects;
    }

    console.log(savedProjects);
}