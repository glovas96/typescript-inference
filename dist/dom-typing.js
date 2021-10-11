export function readTextInput(id) {
    const el = document.getElementById(id);
    if (!(el instanceof HTMLInputElement)) {
        throw new Error(`#${id} is not input`);
    }
    return el.value;
}
export function bindLabel(input, label) {
    label.htmlFor = input.id;
}
