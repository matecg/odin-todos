import { createWithStyle } from "../utils.js";
import { getRandomHexColor } from "../utils.js";

export default function AddProject(onAddProject) {
    const dialog = document.createElement('dialog');
    dialog.closedBy = "any";
    const form = document.createElement('form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        onAddProject(data);
    });
    const submitBtn = createWithStyle('button', {text: "Add"});
    submitBtn.type = "submit";

    const titleContainer = document.createElement('div');
    const titleLabel = createWithStyle('label', {text: "Title:"});
    titleLabel.htmlFor = "proj-title"
    const titleInput = document.createElement('input');
    titleInput.id = "proj-title";
    titleInput.name = "title";
    titleInput.type = "text";
    titleInput.required = true;
    titleContainer.appendChild(titleLabel);
    titleContainer.appendChild(titleInput);

    const descriptionContainer = document.createElement('div');
    const descriptionLabel = createWithStyle('label', {text: "Description:"});
    const description = document.createElement('textarea');
    description.id = "proj-description";
    description.name = "description";
    descriptionLabel.htmlFor = "proj-description";
    descriptionContainer.appendChild(descriptionLabel);
    descriptionContainer.appendChild(description);

    const colorContainer = document.createElement('div');
    const colorPicker = document.createElement('input');
    const colorLabel = createWithStyle('label', {text: "Project color:"});
    const randomColorBtn = createWithStyle('button', {text: "Random"});
    colorPicker.type = "color";
    colorPicker.id = "proj-color";
    colorPicker.name = "proj-color";
    colorPicker.value = getRandomHexColor();
    colorLabel.htmlFor = "proj-color";
    randomColorBtn.type = "button";
    randomColorBtn.addEventListener('click', () => {
        colorPicker.value = getRandomHexColor();
    });
    colorContainer.appendChild(colorLabel);
    colorContainer.appendChild(colorPicker);
    colorContainer.appendChild(randomColorBtn);

    form.appendChild(titleContainer);
    form.appendChild(descriptionContainer);
    form.appendChild(colorContainer);
    form.appendChild(submitBtn);
    dialog.appendChild(form);
    return dialog;
}