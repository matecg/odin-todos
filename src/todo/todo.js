export const priorityNames = ["N/A", "Low", "Moderate", "High", "Urgent"];

export default class Todo {
    constructor(title, dueDate, description = null, priority = 0, createdAt = Date.now(), done = false, id = crypto.randomUUID()) {
        this._id = id;
        this._title = title;
        this.description = description;
        this._createdAt = new Date(createdAt);
        this.dueDate = new Date(dueDate);
        this._priority = priorityNames[priority];
        this._done = done;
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

    get priority() {
        return this._priority;
    }

    set priority(value) {
        if (value >= 0 && value < priorityNames.length)
            this._priority = priorityNames[length];
    }

    get createdAt() {
        return this._createdAt;
    }

    get done() {
        return this._done;
    }

    toggleDone() {
        this._done = !this._done;
    }

    toSaveString() {
        return JSON.stringify({
            id: this._id.toString(),
            title: this.title,
            description: this.description,
            priority: priorityNames.findIndex(prt => prt === this.priority),
            createdAt: this.createdAt.toString(),
            dueDate: this.dueDate.toString(),
            done: this._done
        })
    }

    static createTodo(savedTodo) {
        const { id,
            title,
            description,
            priority,
            createdAt,
            dueDate,
            done } = JSON.parse(savedTodo);
        return new Todo(title, dueDate, description, priority, createdAt, done, id);
    }
}