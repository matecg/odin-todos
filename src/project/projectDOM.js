export function ProjectDom(projects) {
    const parent = document.createElement('div');
    projects.forEach(prj => {
        const div = document.createElement('div');
        const titlePara = document.createElement('p');
        titlePara.textContent = prj.title;
        div.appendChild(titlePara);

        const todosContainer = document.createElement('div');
        // This must be moved to an independent function later
        if (prj.todos.length === 0) {
            const emptyPara = document.createElement('div');
            emptyPara.textContent = "No To-Dos on this project yet!";
            todosContainer.appendChild(emptyPara);
        } else {
            prj.todos.forEach(td => {
                const tdTitlePara = document.createElement('p')
                tdTitlePara.textContent = td.title;
                todosContainer.appendChild(tdTitlePara);
            });
        }
        div.append(todosContainer);
        parent.append(div);
    })
    return parent;
}