import Todo from "../todo/todo.js";
import { getRandomHexColor } from "../utils.js";

export default class Project {
    constructor(title, color, description = null, id = crypto.randomUUID(), createdAt = Date.now()) {
        this._title = title;
        this.description = description;
        this.color = color;
        this._createdAt = createdAt;
        this._id = id;
        this._todos = [];
    }

    get id() {
        return this._id;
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
        if (todo instanceof Todo
            && !this.todos.includes(proj => proj.id === todo.id))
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

    updateTodo(id, { title, description, dueDate, priority }) {
        const todoIdx = this._todos.findIndex(td => td.id === id);
        if (todoIdx === -1) return;

        this._todos[todoIdx].title = title ? title : this._todos[todoIdx].title;
        this._todos[todoIdx].description = description ? description : this._todos[todoIdx].description;
        this._todos[todoIdx].dueDate = dueDate ? dueDate : this._todos[todoIdx].dueDate;
        this._todos[todoIdx].priority = priority ? priority : this._todos[todoIdx].priority;
    }

    toSaveString() {
        return JSON.stringify({
            id: this._id,
            title: this._title,
            description: this.description,
            color: this.color,
            createdAt: this.createdAt,
            todos: this.todos.map(td => td.toSaveString())
        })
    }

    static createProject(savedProject) {
        const projObj = JSON.parse(savedProject);
        projObj.todos = projObj.todos.map(td => Todo.createTodo(td));
        const { title, description, color, createdAt, id } = projObj;
        const project = new Project(title, color, description, id, createdAt);
        projObj.todos.forEach(td => project.addTodo(td));
        return project;
    }
}