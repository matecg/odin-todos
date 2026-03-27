import { createWithStyle } from "../utils.js";

export function TodoDom(todo) {
    const container = document.createElement('div');
    container.appendChild(createWithStyle('p', {text: todo.title}));
    container.appendChild(createWithStyle("p", {text: `Created at: ${todo.createdAt}`}));
    
    return container;
}