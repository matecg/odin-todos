import { createWithStyle } from "../utils.js";
import  TodoDisplay  from "../todo/TodoDisplay.js";
import AddTodo from "../todo/AddTodo.js";
import "./project.css";

export default function ProjectDisplay(projects, onAddTodo, onTodoDone) {
    const parent = document.createElement('div');
    projects.forEach(prj => {
        const div = document.createElement('div');
        const titleContainer = document.createElement('div');
        const titlePara = createWithStyle('h3', {text: prj.title});
        const todoDialog = AddTodo(onAddTodo, prj.id);

        titleContainer.classList.add('projects-title');
        titleContainer.style.borderBottom = `2px solid ${prj.color}`;
        titleContainer.style.padding = "14px";
        titleContainer.style.paddingBottom = "4px";
        titleContainer.appendChild(titlePara);
        titlePara.style.color = prj.color;
        div.appendChild(titleContainer);
        div.appendChild(todoDialog);

        const todosContainer = document.createElement('div');
        if (prj.todos.length === 0) {
            const emptyPara = createWithStyle('p', {text: "No To-Dos on this project yet!"});
            todosContainer.appendChild(emptyPara);
        } else {
            prj.todos.forEach(td => {
                todosContainer.appendChild(TodoDisplay(td, onTodoDone));
            });
        }
        const addTodoBtn = createWithStyle('button', {text: "Add Todo"});
        addTodoBtn.classList.add('add-btn')
        addTodoBtn.addEventListener('click', () => {
            todoDialog.showModal();
        })
        titleContainer.appendChild(addTodoBtn);
        div.append(todosContainer);
        parent.append(div);
    })
    return parent;
}