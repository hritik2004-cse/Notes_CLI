import fs from "fs";
import path from "path";
import { Todo } from "./types.js";
import { fileURLToPath } from "url";
import generateID from "./utility.js";

export const filePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "data",
  "todos.json",
);

export const getTodos = (): Todo[] => {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

export const saveTodo = (todos: Todo[]) => {
  fs.writeFileSync(filePath, JSON.stringify(todos));
};
