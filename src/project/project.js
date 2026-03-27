import Todo from "../todo/todo.js";
import { getRandomHexColor } from "../utils.js";

const DEFAULT_COLOR = "#000";

export default class Project {
    constructor(title, description = null, color = DEFAULT_COLOR) {
        this._title = title;
        this.description = description;
        this.color = color;
        this._createdAt = Date.now();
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