import { createWithStyle } from "../utils.js";

export default function TodoDisplay(todo, onTodoDone) {
    const container = document.createElement('div');
    container.appendChild(createWithStyle('p', {text: todo.title}));
    container.appendChild(createWithStyle("p", {text: `Created at: ${todo.createdAt}`}));
    container.appendChild(createWithStyle('p', {text: `Due date: ${todo.dueDate}`}));
    const doneCheckbox = document.createElement('input');
    doneCheckbox.type = 'checkbox';
    doneCheckbox.name = 'done';
    doneCheckbox.checked = todo.done;
    doneCheckbox.addEventListener('change', () => {
        onTodoDone(todo.id);
    });
    container.appendChild(doneCheckbox);
    container.appendChild(createWithStyle('p', {text: `Priority: ${todo.priority}`}));
    return container;
}