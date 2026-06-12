# Todo-list

A todo-list project where you can create todos for different Projects.
New projects can be created and todos can be added in them. The todos 
can consist of a title, description, due date, priority (low, medium, high),
notes, check (completed or incomplete), and project name to which the todo
belongs.

## Features
- Create new projects
- Delete projects
- Create new todos
- Delete todos
- Mark todos as complete
- Local storage for data persistence

## Live preview

[Click here to view](https://pranav-shivale.github.io/todo-list/)

## Learnings

I was able to apply quite possibly everything I learned from The Odin Project
in this todo-list project.
To name things I learned and used in this project:

- ES6 modules: I used different modules for different parts in the project,
like for the main app logic `index.js`, `todo.js` and `project.js` are used, 
which handle the todo and project logic of the app. For the DOM related stuff 
`sidebar.js`, `header.js` and `mainContent.js` are used. Also for local storage
so that when page is loaded the todos and projects don't disappear `localStorage.js` 
is used.

- Separate APP and DOM logic: This might be the _most important_ concept I learned
and used in via this project. The APP logic is completely separated. The DOM logic 
just displays todos and projects on the screen, by no means can it change the APP
_logic_.  

- Webpack: I created and template webpack repository and cloned that for this
project.

- SOLID principles: I tried as much as possible to implement five SOLID principles.
But at few places for flexibility sake they might not be applicable. 

- Local Storage: For the first time I got to use browser local storage so that the
data doesn't disappear after page refreshes or browser window closing.

## To run
```bash
npm install
npm webpack serve
```