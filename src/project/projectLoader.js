import Project from "./project.js";

const PROJECTS_KEY = "projects";

export function loadProjects() {
    const projects = [];
    const savedProjects = JSON.parse(localStorage.getItem("projects"));
    if (!savedProjects || savedProjects.length === 0) {
        const defaultProj = new Project("default");
        projects.push(defaultProj);
        return projects;
    }
    console.log(savedProjects);
    savedProjects.forEach(project => {
        projects.push(Project.createProject(project));
    });
    return projects;
}

export function saveProjects(projects) {
    if (!projects) return;
    if (projects.length === 0) localStorage.removeItem(PROJECTS_KEY);
    projects = projects.map(prj => prj.toSaveString());
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}