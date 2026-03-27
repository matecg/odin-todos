import { createWithStyle } from "../utils.js";
import { TodoDom } from "../todo/todoDOM.js";

export function ProjectsDom(projects) {
    const parent = document.createElement('div');
    projects.forEach(prj => {
        const div = document.createElement('div');
        const titlePara = createWithStyle('p', {text: prj.title});
        div.appendChild(titlePara);

        const todosContainer = document.createElement('div');
        // This must be moved to an independent function later
        if (prj.todos.length === 0) {
            const emptyPara = createWithStyle('p', {text: "No To-Dos on this project yet!"});
            todosContainer.appendChild(emptyPara);
        } else {
            prj.todos.forEach(td => {
                todosContainer.appendChild(TodoDom(td));
            });
        }
        const addTodoBtn = createWithStyle('button', {text: "Add Todo"});
        addTodoBtn.addEventListener('click', () => {
            console.log("Todo: create todo modal for todo creation.");
        })
        div.appendChild(addTodoBtn);
        div.append(todosContainer);
        parent.append(div);
    })
    return parent;
}