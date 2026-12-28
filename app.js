const fields = {
  task: document.querySelector('#task'),
  context: document.querySelector('#context'),
  constraints: document.querySelector('#constraints'),
  done: document.querySelector('#done'),
};
const output = document.querySelector('#output');
const status = document.querySelector('#status');

function value(field) {
  return fields[field].value.trim();
}

function buildPrompt() {
  const task = value('task');
  if (!task) return '';

  const sections = [`## Task\n${task}`];
  if (value('context')) sections.push(`## Context\n${value('context')}`);
  if (value('constraints')) sections.push(`## Constraints\n${value('constraints')}`);
  if (value('done')) sections.push(`## Done when\n${value('done')}`);
  sections.push('## Instructions\nFirst inspect the relevant parts of the project. Make the smallest complete change, then summarize what changed and mention anything I should check.');
  return sections.join('\n\n');
}

function render() {
  output.textContent = buildPrompt();
}

Object.values(fields).forEach((field) => field.addEventListener('input', render));

document.querySelector('#exampleButton').addEventListener('click', () => {
  fields.task.value = 'Add a dark mode toggle to the settings page.';
  fields.context.value = 'This is a small personal dashboard built with plain HTML, CSS, and JavaScript. The settings page already has a theme section.';
  fields.constraints.value = 'Keep the existing layout. Do not add dependencies. Store the selected theme in localStorage.';
  fields.done.value = 'The toggle switches between light and dark themes, remembers the choice after refresh, and can be used with a keyboard.';
  render();
  fields.task.focus();
});

document.querySelector('#clearButton').addEventListener('click', () => {
  Object.values(fields).forEach((field) => { field.value = ''; });
  render();
  status.textContent = 'Cleared. Your notes stay on this device.';
  fields.task.focus();
});

document.querySelector('#copyButton').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const prompt = buildPrompt();
  if (!prompt) {
    status.textContent = 'Add a task first, then copy the prompt.';
    fields.task.focus();
    return;
  }

  try {
    await navigator.clipboard.writeText(prompt);
    button.textContent = 'Copied!';
    status.textContent = 'Prompt copied to clipboard.';
    window.setTimeout(() => { button.textContent = 'Copy prompt'; }, 1600);
  } catch {
    status.textContent = 'Clipboard access was blocked. Select and copy the prompt above.';
  }
});

render();

