import { createWithStyle } from "../utils.js";

export default function TodoDisplay(todo) {
    const container = document.createElement('div');
    container.appendChild(createWithStyle('p', {text: todo.title}));
    container.appendChild(createWithStyle("p", {text: `Created at: ${todo.createdAt}`}));
    
    return container;
}