import { createWithStyle, toHTMLDateString } from "../utils.js";
import { priorityNames } from "./todo.js";

export default function AddTodo(onAddTodo, projectId) {
    const dialog = document.createElement('dialog');
    dialog.closedBy = "any";
    const form = document.createElement('form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        data.append("projectId", projectId);
        onAddTodo(data);
    });
    const submitBtn = createWithStyle('button', { text: "Add" });
    submitBtn.type = 'submit';

    const titleContainer = document.createElement('div');
    const titleLabel = createWithStyle('label', { text: "Title:" });
    const titleInput = document.createElement('input');
    titleLabel.htmlFor = "todo-title"
    titleInput.id = "todo-title";
    titleInput.name = "title";
    titleInput.type = "text";
    titleInput.required = true;
    titleContainer.appendChild(titleLabel);
    titleContainer.appendChild(titleInput);

    const descriptionContainer = document.createElement('div');
    const descriptionLabel = createWithStyle('label', { text: "Description:" });
    const description = document.createElement('textarea');
    descriptionLabel.htmlFor = "todo-description";
    description.id = "todo-description";
    description.name = "description";
    descriptionContainer.appendChild(descriptionLabel);
    descriptionContainer.appendChild(description);

    const dueDateContainer = document.createElement('div');
    const dueDateLabel = createWithStyle('label', {text: "Due Date:"});
    const dueDate = document.createElement('input');
    dueDateLabel.htmlFor = 'due-date';
    dueDate.id = 'due-date';
    dueDate.name = 'due-date';
    dueDate.type = 'date';
    dueDate.required = true;
    dueDate.min = toHTMLDateString(Date.now());
    dueDateContainer.appendChild(dueDateLabel);
    dueDateContainer.appendChild(dueDate);

    const priorityContainer = document.createElement('div');
    const priorityLabel = createWithStyle('label', {text: 'Priority:'});
    const prioritySelect = document.createElement('select');
    priorityLabel.htmlFor = 'priority';
    prioritySelect.id = 'priority';
    prioritySelect.name = 'priority';
    priorityNames.forEach((priority, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = priority;
        prioritySelect.appendChild(opt);
    })
    priorityContainer.appendChild(priorityLabel);
    priorityContainer.appendChild(prioritySelect);
    
    form.appendChild(titleContainer);
    form.appendChild(descriptionContainer);
    form.appendChild(priorityContainer);
    form.appendChild(dueDateContainer);

    form.appendChild(submitBtn);
    dialog.appendChild(form);
    return dialog;
}