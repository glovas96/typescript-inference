export function readTextInput(id: string): string {
  const el = document.getElementById(id);
  if (!(el instanceof HTMLInputElement)) {
    throw new Error(`#${id} is not input`);
  }
  return el.value;
}

export function bindLabel(input: HTMLInputElement, label: HTMLLabelElement): void {
  label.htmlFor = input.id;
}