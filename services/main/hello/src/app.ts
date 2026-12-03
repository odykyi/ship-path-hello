export function renderApp(root: HTMLElement): void {
  root.style.padding = '2rem';
  root.style.fontFamily = 'system-ui';

  const title = document.createElement('h1');
  title.textContent = 'hello';

  const note = document.createElement('p');
  note.textContent = 'Frontend resource created with Flisk';

  root.replaceChildren(title, note);
}
