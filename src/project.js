import Todo from "./todo.js";

function getRandomHexColor() {
    const hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];
    let output = "";
    for (let i = 0; i < 7; i++) {
        output += hex[Math.floor(Math.random() * hex.length)];
    }
    return output;
}

export default class Project {
    constructor(title, description = null, color = getRandomHexColor()) {
        this._title = title;
        this.description = description;
        this.color = color;
        this._createdAt = new Date.now();
        this._id = crypto.randomUUID();
        this._todos = [];
    }

    get title() {
        return this._title;
    }

    set title(value) {
        if (typeof value === "string" && value.length > 0)
            this._title = value;
    }

    get createdAt() {
        return this._createdAt;
    }

    get todos() {
        return this._todos.slice(0);
    }

    setRandomColor() {
        this.color = getRandomHexColor();
    }

    addTodo(todo) {
        if (todo instanceof Todo)
            this._todos.push(todo);
    }

    removeTodo(id) {
        const todoIdx = this._todos.findIndex(td => td.id === id);
        if (todoIdx === -1) return;
        this._todos.splice(todoIdx, 1);
    }

    getTodo(id) {
        return this._todos.find(td => td.id === id);
    }

    updateTodo(id, {title, description, dueDate, priority}) {
        const todoIdx = this._todos.findIndex(td => td.id === id);
        if (todoIdx === -1) return;

        this._todos[todoIdx].title = title ? title : this._todos[todoIdx].title;
        this._todos[todoIdx].description = description ? description : this._todos[todoIdx].description;
        this._todos[todoIdx].dueDate = dueDate ? dueDate : this._todos[todoIdx].dueDate;
        this._todos[todoIdx].priority = priority ? priority : this._todos[todoIdx].priority;
    }
}