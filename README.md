# Todo CLI

> A lightweight command-line app for keeping track of everyday tasks.

Add a todo, see what needs doing, mark tasks complete, or remove them—all from your terminal. Your todos are saved locally in `data/todos.json`.

## Features

- Add tasks with readable titles.
- List tasks and view their IDs and completion status.
- Mark a task as complete using its ID.
- Delete a task using its ID.
- Keep todo data in a local JSON file.

## Requirements

- [Node.js](https://nodejs.org/) and npm

## Install

From the project directory, install dependencies and compile the app:

```powershell
npm install
npm run build
```

### Make the `todo` command available

Link the package so you can run `todo` from PowerShell:

```powershell
npm link
```

If PowerShell cannot find `todo` after linking, open a new terminal and try again.

## Commands

| Command | What it does |
| --- | --- |
| `todo add "<title>"` | Create a todo with the given title. |
| `todo list` | Show your todos, their IDs, and completion status. |
| `todo done <id>` | Mark the todo with that ID as complete. |
| `todo delete <id>` | Delete the todo with that ID. |
| `todo --help` | Show command help. |

### Example

```powershell
todo add "Buy groceries"
todo list
```

Use the ID shown by `todo list` to complete or delete a task:

```powershell
todo done <id>
todo delete <id>
```

## Run without linking

You can run the compiled app through its npm script instead of linking the command:

```powershell
npm start -- add "Buy groceries"
npm start -- list
```

## Development

| Script | Description |
| --- | --- |
| `npm run build` | Compile TypeScript from `src/` into `dist/`. |
| `npm run watch` | Recompile when source files change. |
| `npm start -- <command>` | Run a CLI command using the compiled app. |
