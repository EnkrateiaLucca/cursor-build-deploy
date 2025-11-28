# Cursor Basics Demo - Simple Todo App

A super simple Todo app perfect for introducing students to the basics of Cursor AI.

## 🎯 What This App Demonstrates

This minimal Todo app is designed to showcase Cursor's core features:

- **Agent Window** - Ask Cursor to add features or refactor code
- **Composer** - Make multi-file changes across the project
- **Chat** - Ask questions about the code
- **Cmd+K** - Quick inline edits and improvements

## 🚀 Quick Start

Just open `index.html` in your browser! No installation needed.

Or use a simple local server:
```bash
# Python 3
python -m http.server 8000

# Node.js (if you have it)
npx serve
```

Then open [http://localhost:8000](http://localhost:8000)

## 📁 Project Structure

Super simple - just 3 files:
```
todo-app/
├── index.html    # The HTML structure
├── styles.css    # All the styling
└── app.js        # The JavaScript functionality
```

## 📚 Learning Exercises for Students

### Exercise 1: Using Chat
- Open Cursor Chat (`Cmd/Ctrl + L`)
- Ask: "How does the todo state management work?"
- Ask: "What happens when I click the Add button?"

### Exercise 2: Using Cmd+K (Inline Edits)
- Select the "Add" button text in `index.html`
- Press `Cmd+K` (Mac) or `Ctrl+K` (Windows)
- Ask: "Change this to a plus icon"
- Or: "Make this button larger and more prominent"

### Exercise 3: Using Composer (Multi-file Editing)
- Open Composer (`Cmd/Ctrl + I`)
- Ask: "Add a feature to clear all completed todos"
- Watch Cursor make changes across multiple files

### Exercise 4: Using Agent Window
- Open Agent Window (`Cmd/Ctrl + L`)
- Ask: "Add a feature to save todos to localStorage so they persist after refresh"
- Let the agent work autonomously

### Exercise 5: Debugging with Cursor
- Intentionally break something (e.g., remove a closing bracket)
- Ask Cursor Chat: "What's wrong with this code?"
- Let Cursor help you fix it

## 🎓 Teaching Tips

1. **Start Simple**: Show one feature at a time (Chat, then Cmd+K, then Composer)
2. **Live Demo**: Build the app together, asking Cursor for help at each step
3. **Show Mistakes**: Demonstrate how Cursor helps debug errors
4. **Iterate**: Start with basic functionality, then add features using Cursor

## 💡 Next Steps

Once students are comfortable with the basics:
- Add a backend API
- Connect to a database
- Add user authentication
- Deploy to Vercel

---

**Built with ❤️ using Cursor AI**
