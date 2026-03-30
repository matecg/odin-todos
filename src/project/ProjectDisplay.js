import { createWithStyle } from "../utils.js";
import { TodoDisplay } from "../todo/TodoDisplay.js";
import AddTodo from "../todo/AddTodo.js";

export default function ProjectDisplay(projects, onAddTodo) {
    const parent = document.createElement('div');
    console.log(projects);
    projects.forEach(prj => {
        const div = document.createElement('div');
        const titlePara = createWithStyle('p', {text: prj.title});
        const todoDialog = AddTodo(onAddTodo, prj.id);
        div.appendChild(titlePara);
        div.appendChild(todoDialog);

        const todosContainer = document.createElement('div');
        if (prj.todos.length === 0) {
            const emptyPara = createWithStyle('p', {text: "No To-Dos on this project yet!"});
            todosContainer.appendChild(emptyPara);
        } else {
            prj.todos.forEach(td => {
                todosContainer.appendChild(TodoDisplay(td));
            });
        }
        const addTodoBtn = createWithStyle('button', {text: "Add Todo"});
        addTodoBtn.addEventListener('click', () => {
            todoDialog.showModal();
        })
        div.appendChild(addTodoBtn);
        div.append(todosContainer);
        parent.append(div);
    })
    return parent;
}