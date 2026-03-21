const priorityNames = ["N/A", "Low", "Moderate", "High", "Urgent"];

export default class Todo {
    constructor(title, dueDate, description = null, priority = 0) {
        this._id = crypto.randomUUID();
        this._title = title;
        this.description = description;
        this._createdAt = new Date.now();
        this.dueDate = dueDate;
        this._priority = priorityNames[priority];
        this._done = false;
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

    toggleDone() {
        this._done = !this._done;
    }
}