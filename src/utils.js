export function getRandomHexColor() {
    const hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];
    let output = "#";
    for (let i = 0; i < 6; i++) {
        output += hex[Math.floor(Math.random() * hex.length)];
    }
    return output;
}

export function createWithStyle(htmlTag, {text}) {
    const el = document.createElement(htmlTag);
    if (text)
        el.textContent = text;
    return el;
}

export function toHTMLDateString(date) {
    if (typeof date === 'number') date = new Date(date);
    if (!(date instanceof Date)) return;
    return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}