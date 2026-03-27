import Project from "./project.js";

const PROJECTS_KEY = "projects";

export function loadProjects() {
    const projects = [];
    const savedProjects = localStorage.getItem("projects");
    if (!savedProjects) {
        const defaultProj = new Project("default");
        projects.push(defaultProj);
    }
    
    return projects;
}

export function saveProjects(projects) {
    // Call serialize method on each project instance
    localStorage.setItem(PROJECTS_KEY, projects);
}