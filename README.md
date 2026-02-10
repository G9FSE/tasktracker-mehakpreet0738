# Task Tracker CLI

A lightweight, command-line task management application built with Node.js. Organize, track, and manage your tasks efficiently directly from the terminal.

## Features

✅ **Add Tasks** - Create new tasks with auto-generated unique IDs  
✅ **Update Tasks** - Modify task descriptions anytime  
✅ **Delete Tasks** - Remove completed or unwanted tasks  
✅ **Status Management** - Mark tasks as todo, in-progress, or done  
✅ **Smart Listing** - View all tasks or filter by status  
✅ **Persistent Storage** - Tasks automatically saved to `tasks.json`  
✅ **Zero Dependencies** - Uses only Node.js built-in modules  
✅ **Timestamp Tracking** - ISO format creation and update timestamps  

## Requirements

- **Node.js** (v12 or higher)
- **No external packages required** - Built with only `fs`, `path`, and `process` modules

## Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Ensure `task-cli.js` is executable:
   ```bash
   node task-cli.js help
   ```

## Quick Start

### Add a Task
```bash
node task-cli.js add "Buy groceries"
# Output: ✓ Task added successfully (ID: 1)
```

### View All Tasks
```bash
node task-cli.js list
```

### Mark Task as In Progress
```bash
node task-cli.js mark-in-progress 1
# Output: ✓ Task 1 marked as in-progress
```

### Mark Task as Done
```bash
node task-cli.js mark-done 1
# Output: ✓ Task 1 marked as done
```

### Update Task Description
```bash
node task-cli.js update 1 "Buy groceries and cook dinner"
# Output: ✓ Task 1 updated successfully
```

### Delete a Task
```bash
node task-cli.js delete 1
# Output: ✓ Task 1 deleted successfully
```

### Filter Tasks by Status

**View only todo tasks:**
```bash
node task-cli.js list todo
```

**View only in-progress tasks:**
```bash
node task-cli.js list in-progress
```

**View only completed tasks:**
```bash
node task-cli.js list done
```

## Command Reference

| Command | Usage | Description |
|---------|-------|-------------|
| `add` | `add "<description>"` | Create a new task |
| `update` | `update <id> "<description>"` | Update task description |
| `delete` | `delete <id>` | Remove a task |
| `mark-in-progress` | `mark-in-progress <id>` | Mark task as in-progress |
| `mark-done` | `mark-done <id>` | Mark task as completed |
| `list` | `list` | Display all tasks |
| `list todo` | `list todo` | Show only todo tasks |
| `list in-progress` | `list in-progress` | Show only in-progress tasks |
| `list done` | `list done` | Show only completed tasks |
| `help` | `help` | Display help information |

## Task Properties

Each task automatically includes:

```json
{
  "id": 1,
  "description": "Buy groceries",
  "status": "todo",
  "createdAt": "2026-02-10T14:43:47.741Z",
  "updatedAt": "2026-02-10T14:44:22.420Z"
}
```

- **id**: Unique identifier (auto-generated, increments by 1)
- **description**: Text describing the task
- **status**: Current state (`todo`, `in-progress`, or `done`)
- **createdAt**: ISO 8601 timestamp when task was created
- **updatedAt**: ISO 8601 timestamp when task was last modified

## Data Storage

Tasks are stored in a `tasks.json` file in the current working directory:

```
current-directory/
├── task-cli.js
└── tasks.json
```

The JSON file is automatically created on first use and updated with every operation.

### Sample tasks.json

```json
[
  {
    "id": 1,
    "description": "Buy groceries",
    "status": "in-progress",
    "createdAt": "2026-02-10T14:43:47.741Z",
    "updatedAt": "2026-02-10T14:44:22.420Z"
  },
  {
    "id": 2,
    "description": "Complete project report",
    "status": "done",
    "createdAt": "2026-02-10T14:44:07.333Z",
    "updatedAt": "2026-02-10T14:44:22.488Z"
  }
]
```

## Error Handling

The application handles errors gracefully:

- ❌ Missing task ID when required
- ❌ Invalid task ID (non-existent)
- ❌ Empty task description
- ❌ Invalid command or filter
- ❌ File system errors (permissions, disk space)

All error messages provide helpful guidance on how to fix the issue.

## Usage Examples

### Complete Workflow

```bash
# 1. Create tasks
node task-cli.js add "Learn Node.js"
node task-cli.js add "Build CLI application"
node task-cli.js add "Write documentation"

# 2. View all tasks
node task-cli.js list

# 3. Start working on a task
node task-cli.js mark-in-progress 1

# 4. Update task details
node task-cli.js update 2 "Build and test CLI application"

# 5. Mark task as complete
node task-cli.js mark-done 1

# 6. Filter by status
node task-cli.js list todo
node task-cli.js list in-progress
node task-cli.js list done

# 7. Remove task
node task-cli.js delete 3
```

## Project Structure

```
task-cli.js          Main CLI application (production-ready)
tasks.json          Task data store (auto-generated)
README.md           This documentation
```

## Technical Details

### No External Dependencies

This project uses **only Node.js built-in modules**:
- `fs` - File system operations for reading/writing tasks.json
- `path` - Cross-platform path handling
- `process` - Command-line argument parsing and process management

### Code Quality

- ✅ Well-commented, production-ready code
- ✅ Comprehensive error handling
- ✅ User-friendly console output with visual indicators
- ✅ Input validation and sanitization
- ✅ ISO 8601 timestamp format for data portability

### Performance

- ⚡ Lightweight and fast (no framework overhead)
- ⚡ Direct file system operations
- ⚡ Minimal memory footprint
- ⚡ Suitable for local task management

## Limitations

- Single-file data storage (not suitable for concurrent multi-process writes)
- Local file system only (not cloud-based)
- Command-line interface only (no GUI)
- No authentication or user management

## Future Enhancements

Potential improvements for future versions:
- Priority levels for tasks
- Due dates and reminders
- Task categories/tags
- Recurring tasks
- Export to CSV/Markdown
- Configuration file support
- Multiple task lists

## License

This project is open source and available for educational purposes.

## Author Notes

This Task Tracker CLI demonstrates:
- Effective use of Node.js built-in modules
- Clean CLI design with intuitive commands
- Robust error handling and validation
- Persistent data management with JSON
- Professional code organization and documentation

Perfect for learning Node.js fundamentals and building practical command-line applications!
