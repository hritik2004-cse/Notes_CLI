#!/usr/bin/env node

import fs from "fs";
import path from "path";
import chalk from "chalk";
import { Todo } from "./types.js";
import { Command } from "commander";
import { filePath, getTodos } from "./storage.js";
import { addTask, deleteTask, markDone } from "./todos.js";

const program = new Command();

// checking if data/todos.json exist
if (!fs.existsSync(filePath)) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify([]));
}

program
  .name("todo")
  .description("A simple CLI for managing your todos.")
  .version("1.0.0");

// add a todo
program
  .command("add")
  .argument("<title>", "Task name")
  .action((title) => {
    addTask(title);
    console.log(chalk.greenBright(`Added todo: ${title}`));
  });

//  list all todos
program.command("list").action(() => {
  const todoArr: Todo[] = getTodos();

  if (todoArr.length === 0) {
    console.log(chalk.yellowBright("Todos not found"));
  } else {
    console.log(chalk.blueBright("\n Todo List:\n"));
    todoArr.forEach((todo) => {
      const status = todo.completed ? chalk.green("✓") : chalk.red("x");
      console.log(`[${todo.id}] ${status} ${chalk.blue(todo.title)}`);
    });
  }
});

// mark a task completed
program
  .command("done")
  .argument("<id>", "Todo ID")
  .action((id) => {
    markDone(id);
  });

// delete a todo
program
  .command("delete")
  .argument("<id>", "Task ID")
  .action((id) => {
    deleteTask(id);
  });

program.parse();
