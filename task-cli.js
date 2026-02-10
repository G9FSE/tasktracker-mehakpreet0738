#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const process = require('process');

// Path to tasks.json in current working directory
const TASKS_FILE = path.join(process.cwd(), 'tasks.json');

/**
 * Load tasks from tasks.json file
 * Returns empty array if file doesn't exist
 */
function loadTasks() {
  try {
    if (fs.existsSync(TASKS_FILE)) {
      const data = fs.readFileSync(TASKS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading tasks:', error.message);
  }
  return [];
}

/**
 * Save tasks to tasks.json file
 */
function saveTasks(tasks) {
  try {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf8');
  } catch (error) {
    console.error('Error saving tasks:', error.message);
    process.exit(1);
  }
}

/**
 * Generate next unique ID based on existing tasks
 */
function generateId(tasks) {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map(t => t.id)) + 1;
}

/**
 * Find task by ID
 */
function findTaskById(id, tasks) {
  return tasks.find(t => t.id === parseInt(id, 10));
}

/**
 * Add a new task
 */
function addTask(description, tasks) {
  if (!description || description.trim() === '') {
    console.error('Error: Task description cannot be empty');
    process.exit(1);
  }

  const task = {
    id: generateId(tasks),
    description: description.trim(),
    status: 'todo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(task);
  saveTasks(tasks);
  console.log(`✓ Task added successfully (ID: ${task.id})`);
}

/**
 * Update task description
 */
function updateTask(id, description, tasks) {
  if (!description || description.trim() === '') {
    console.error('Error: Task description cannot be empty');
    process.exit(1);
  }

  const task = findTaskById(id, tasks);
  if (!task) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  task.description = description.trim();
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log(`✓ Task ${id} updated successfully`);
}

/**
 * Delete a task by ID
 */
function deleteTask(id, tasks) {
  const index = tasks.findIndex(t => t.id === parseInt(id, 10));
  if (index === -1) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  const task = tasks.splice(index, 1)[0];
  saveTasks(tasks);
  console.log(`✓ Task ${id} deleted successfully`);
}

/**
 * Mark task as in-progress
 */
function markInProgress(id, tasks) {
  const task = findTaskById(id, tasks);
  if (!task) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  if (task.status === 'in-progress') {
    console.log(`Task ${id} is already in-progress`);
    return;
  }

  task.status = 'in-progress';
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log(`✓ Task ${id} marked as in-progress`);
}

/**
 * Mark task as done
 */
function markDone(id, tasks) {
  const task = findTaskById(id, tasks);
  if (!task) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  if (task.status === 'done') {
    console.log(`Task ${id} is already done`);
    return;
  }

  task.status = 'done';
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log(`✓ Task ${id} marked as done`);
}

/**
 * List tasks with optional status filter
 */
function listTasks(tasks, filter = null) {
  let filtered = tasks;

  if (filter) {
    filtered = tasks.filter(t => t.status === filter);
  }

  if (filtered.length === 0) {
    console.log(filter ? `No ${filter} tasks found` : 'No tasks found');
    return;
  }

  console.log('');
  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║                        TASK TRACKER                            ║');
  console.log('╚════════════════════════════════════════════════════════════════╝');
  console.log('');

  filtered.forEach(task => {
    const statusSymbol = task.status === 'done' ? '✓' : task.status === 'in-progress' ? '⏳' : '○';
    const statusDisplay = task.status === 'done' ? '[done]' : task.status === 'in-progress' ? '[in-progress]' : '[todo]';

    console.log(`${statusSymbol} ID: ${task.id.toString().padEnd(3)} | ${task.description}`);
    console.log(`  Status: ${statusDisplay} | Created: ${task.createdAt.split('T')[0]} | Updated: ${task.updatedAt.split('T')[0]}`);
    console.log('');
  });
}

/**
 * Display help message
 */
function showHelp() {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║              TASK TRACKER CLI - HELP                           ║
╚════════════════════════════════════════════════════════════════╝

USAGE:
  node task-cli.js <command> [options]

COMMANDS:
  add "<description>"          Add a new task
  update <id> "<description>"  Update an existing task's description
  delete <id>                  Delete a task
  mark-in-progress <id>        Mark task as in-progress
  mark-done <id>               Mark task as done
  list                         List all tasks
  list todo                    List only todo tasks
  list in-progress             List only in-progress tasks
  list done                    List only completed tasks
  help                         Show this help message

EXAMPLES:
  node task-cli.js add "Buy groceries"
  node task-cli.js add "Complete project report"
  node task-cli.js list
  node task-cli.js list todo
  node task-cli.js mark-in-progress 1
  node task-cli.js update 1 "Buy groceries and cook dinner"
  node task-cli.js mark-done 1
  node task-cli.js delete 2

TASK PROPERTIES:
  • id: Unique identifier (auto-generated)
  • description: Task description text
  • status: todo | in-progress | done
  • createdAt: Task creation timestamp (ISO format)
  • updatedAt: Last update timestamp (ISO format)

DATA:
  Tasks are stored in: ${TASKS_FILE}
  `);
}

/**
 * Main function - entry point for CLI
 */
function main() {
  const args = process.argv.slice(2);

  // Show help if no arguments provided
  if (args.length === 0) {
    showHelp();
    return;
  }

  const command = args[0];
  const tasks = loadTasks();

  switch (command) {
    case 'add':
      if (args.length < 2) {
        console.error('Error: Please provide a task description');
        console.error('Usage: node task-cli.js add "<description>"');
        process.exit(1);
      }
      addTask(args.slice(1).join(' '), tasks);
      break;

    case 'update':
      if (args.length < 3) {
        console.error('Error: Please provide task ID and new description');
        console.error('Usage: node task-cli.js update <id> "<description>"');
        process.exit(1);
      }
      updateTask(args[1], args.slice(2).join(' '), tasks);
      break;

    case 'delete':
      if (args.length < 2) {
        console.error('Error: Please provide a task ID');
        console.error('Usage: node task-cli.js delete <id>');
        process.exit(1);
      }
      deleteTask(args[1], tasks);
      break;

    case 'mark-in-progress':
      if (args.length < 2) {
        console.error('Error: Please provide a task ID');
        console.error('Usage: node task-cli.js mark-in-progress <id>');
        process.exit(1);
      }
      markInProgress(args[1], tasks);
      break;

    case 'mark-done':
      if (args.length < 2) {
        console.error('Error: Please provide a task ID');
        console.error('Usage: node task-cli.js mark-done <id>');
        process.exit(1);
      }
      markDone(args[1], tasks);
      break;

    case 'list':
      if (args.length === 1) {
        // List all tasks
        listTasks(tasks);
      } else if (args[1] === 'done' || args[1] === 'todo' || args[1] === 'in-progress') {
        // List filtered tasks
        listTasks(tasks, args[1]);
      } else {
        console.error(`Error: Unknown filter "${args[1]}"`);
        console.error('Valid filters: todo, in-progress, done');
        process.exit(1);
      }
      break;

    case 'help':
      showHelp();
      break;

    default:
      console.error(`Error: Unknown command "${command}"`);
      console.error('Run "node task-cli.js help" for usage information');
      process.exit(1);
  }
}

// Run main function
main();
