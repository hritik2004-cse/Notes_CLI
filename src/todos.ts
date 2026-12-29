import chalk from "chalk";
import { log } from "console";
import { Todo } from "./types.js";
import generateID from "./utility.js";
import { getTodos, saveTodo } from "./storage.js";

export const addTask = (title: string) => {
  const todos: Todo[] = getTodos();
  const id = generateID();

  todos.push({
    id: Number(id),
    title: title,
    completed: false,
  });

  saveTodo(todos);
};

export const deleteTask = (id: string) => {
  const todos: Todo[] = getTodos();
  const todoIdx = todos.findIndex((t) => t.id === Number(id));

  if (todoIdx === -1) {
    log(chalk.redBright(`Todo with id: ${id} not found`));
    return;
  }

  todos.splice(todoIdx, 1);
  console.log(chalk.greenBright(`Deleted todo with ID ${id}`));

  saveTodo(todos);
};

export const markDone = (id: string) => {
  const todos: Todo[] = getTodos();
  const todo = todos.find((t) => t.id === Number(id));

  if (!todo) {
    log(chalk.redBright(`Todo with id: ${id} not found`));
    return;
  }

  todo.completed = true;
  console.log(chalk.bgCyan(`Marked todo ${id} as completed`));

  saveTodo(todos);
};
