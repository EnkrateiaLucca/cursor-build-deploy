# Stream Plan: Building & Deploying Apps with Cursor & Vercel

## 🎯 Stream Overview

**Duration:** ~60-90 minutes  
**Goal:** Build a full-stack app from scratch using Cursor AI and deploy it to Vercel

---

## 💡 App Ideas to Build

### Option 1: **AI-Powered Quote Generator** ⭐ (Recommended)

- **What it does:** Generate inspirational quotes with AI, save favorites, share to social
- **Why it's great:** Shows API integration, state management, modern UI
- **Tech stack:** Next.js 14, TypeScript, Tailwind, OpenAI API (or similar)
- **Features to build:**
  - Generate quotes with AI
  - Save favorites (localStorage or simple DB)
  - Copy to clipboard
  - Beautiful card-based UI
- **Cursor showcase:** Agent Window for scaffolding, Composer for multi-component features

### Option 2: **URL Shortener with Analytics**

- **What it does:** Shorten URLs, track clicks, view analytics dashboard
- **Why it's great:** Full CRUD operations, database integration, API routes
- **Tech stack:** Next.js 14, TypeScript, Prisma + PostgreSQL (or Vercel KV)
- **Features to build:**
  - Create short URLs
  - Redirect functionality
  - Click tracking
  - Analytics dashboard
- **Cursor showcase:** Multi-file API routes, database schema generation with Agent

### Option 3: **Markdown Editor with Live Preview**

- **What it does:** Real-time markdown editor with preview, export options
- **Why it's great:** Shows real-time updates, file handling, modern editor UX
- **Tech stack:** Next.js 14, TypeScript, Tailwind, markdown parser
- **Features to build:**
  - Split-pane editor/preview
  - Syntax highlighting
  - Export to PDF/HTML
  - Save drafts (localStorage)
- **Cursor showcase:** Complex component interactions, real-time state management

### Option 4: **Pomodoro Timer with Task Management**

- **What it does:** Pomodoro timer with task list, session tracking, stats
- **Why it's great:** Timer logic, state persistence, progress tracking
- **Tech stack:** Next.js 14, TypeScript, Tailwind, localStorage/DB
- **Features to build:**
  - 25/5 minute timer cycles
  - Task list with checkboxes
  - Session history
  - Daily/weekly stats
- **Cursor showcase:** Timer logic, state management, data visualization

### Option 5: **Random Meal Generator**

- **What it does:** Generate random meal ideas, save favorites, shopping list
- **Why it's great:** API integration (meal APIs), list management, practical use case
- **Tech stack:** Next.js 14, TypeScript, Tailwind, external meal API
- **Features to build:**
  - Fetch random meals from API
  - Display ingredients & instructions
  - Save favorite meals
  - Generate shopping list
- **Cursor showcase:** External API integration, data transformation, UI components

### Option 6: **Color Palette Generator**

- **What it does:** Generate color palettes, copy hex codes, export as CSS/JSON
- **Why it's great:** Visual appeal, simple but polished, great for UI showcase
- **Tech stack:** Next.js 14, TypeScript, Tailwind
- **Features to build:**
  - Generate random palettes
  - Lock colors while regenerating
  - Copy hex codes
  - Export palette formats
  - Accessibility contrast checker
- **Cursor showcase:** Color algorithms, export functionality, accessibility features

### 🎯 Recommendation

**Go with Option 1 (AI Quote Generator)** or **Option 6 (Color Palette Generator)** - both are visually engaging, buildable in the time frame, and showcase Cursor's capabilities without getting too complex.

---

## 📋 Agenda

### 1. Introduction & Setup (5-10 min)

- **What is Cursor?** - AI-powered code editor built on VS Code
  - 📚 [Cursor Quickstart Guide](https://docs.cursor.com/en/get-started/quickstart)
- **Key differentiators:** Agent Window, Composer, Chat, inline AI
- **Quick setup:** Install Cursor, connect GitHub (for Vercel integration)
  - 📚 [Cursor Quickstart Guide](https://docs.cursor.com/en/get-started/quickstart)
- **Project scope:** What we're building today (e.g., Todo app, blog, API + frontend)
- **Worktrees (optional mention):** Automated environment setup with `.cursor/worktrees.json`

### 2. Cursor's New Features Deep Dive (10-15 min)

- **Agent Window** ⭐ (NEW)
  - What it is: Persistent AI agent that works alongside your code
  - How to open: `Cmd/Ctrl + L` or Agent button
  - Use cases: Long-running tasks, multi-file changes, complex refactoring
  - Live demo: Ask agent to scaffold project structure
  - 📚 [Background Agents Documentation](https://docs.cursor.com/background-agents)

- **Composer** (Multi-file editing)
  - Creating features across multiple files
  - Context-aware code generation
  - 📚 [Cursor Quickstart Guide - Composer](https://docs.cursor.com/en/get-started/quickstart)

- **Chat** (Quick questions)
  - Inline code explanations
  - Debugging assistance
  - 📚 [Cursor Quickstart Guide - Chat](https://docs.cursor.com/en/get-started/quickstart)

- **Cmd+K** (Inline edits)
  - Quick single-file changes
  - Code improvements on the fly
  - 📚 [Cursor Quickstart Guide - Inline Edit](https://docs.cursor.com/en/get-started/quickstart)

### 3. Building the App (30-40 min)

- **Project initialization**
  - Use Agent Window to: "Create a Next.js 14 app with TypeScript and Tailwind CSS"
  - Show how agent handles multiple files at once
  - 📚 [Background Agents Documentation](https://docs.cursor.com/background-agents)

- **Feature development workflow**
  - Build API routes (Next.js API routes or separate backend)
  - Create UI components
  - Add database integration (optional: Prisma + PostgreSQL)
  - Implement authentication (optional: NextAuth.js)
  - 📚 [Cursor Quickstart Guide](https://docs.cursor.com/en/get-started/quickstart)

- **Live coding highlights:**
  - Use Composer for multi-file features
  - Use Chat for quick clarifications
  - Use Cmd+K for inline improvements
  - Show agent handling complex tasks autonomously
  - 📚 [Cursor Documentation](https://docs.cursor.com/)

### 4. Testing & Refinement (5-10 min)

- **Testing locally**
  - Run dev server
  - Test features
  - Use Cursor to fix bugs (show AI debugging)
  - 📚 [Cursor Quickstart Guide - Chat & Debugging](https://docs.cursor.com/en/get-started/quickstart)

- **Code quality**
  - Ask agent to review code
  - Refactor suggestions
  - Add error handling
  - 📚 [Background Agents Documentation](https://docs.cursor.com/background-agents)

### 5. Deploying to Vercel (10-15 min)

- **Vercel setup**
  - Connect GitHub repo
  - Import project in Vercel dashboard
  - 📚 [Vercel Getting Started](https://vercel.com/docs/get-started)

- **Environment variables**
  - Set up in Vercel dashboard
  - Show how to manage secrets
  - 📚 [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

- **Deployment process**
  - Automatic deployments on push
  - Preview deployments for PRs
  - Production deployment
  - 📚 [Vercel Deployments](https://vercel.com/docs/concepts/deployments)

- **Post-deployment**
  - Verify app is live
  - Test production features
  - Show Vercel analytics/insights
  - 📚 [Vercel Analytics](https://vercel.com/docs/analytics)

### 6. Advanced Tips & Best Practices (5-10 min)

- **Cursor workflows:**
  - When to use Agent Window vs Chat vs Composer
  - Writing effective prompts
  - Managing context and file selection
  - 📚 [Cursor Documentation](https://docs.cursor.com/)
  - 📚 [Background Agents Documentation](https://docs.cursor.com/background-agents)

- **Worktrees Magic** ⭐ (Advanced Feature)
  - **What it is:** `.cursor/worktrees.json` configuration for automated environment setup
  - **How it works:** Define custom setup commands per environment/worktree
  - **Use cases:**
    - Node projects: Auto-run `npm ci` and copy `.env` files
    - Python projects: Auto-activate venvs and install requirements
    - Isolated environments for parallel development
  - **Benefits:** All automatic, all isolated - perfect for agent-based workflows
  - **Demo:** Show worktree config example (if time permits)
  - 📚 [Cursor Documentation](https://docs.cursor.com/) (search for worktrees)

- **Vercel optimization:**
  - Edge functions
  - Image optimization
  - Performance monitoring
  - 📚 [Vercel Documentation](https://vercel.com/docs)

- **CI/CD with Cursor + Vercel:**
  - Git workflow
  - Branch protection
  - Preview deployments
  - 📚 [Vercel Git Integration](https://vercel.com/docs/concepts/git)

### 7. Q&A & Wrap-up (5-10 min)

- Answer viewer questions
- Share resources:
  - Cursor docs
  - Vercel docs
  - Project repo link
- Next steps for viewers

---

## 🎬 Key Demo Moments

1. **Agent Window Magic:** Show agent creating entire project structure in one go
2. **Multi-file Feature:** Build a complete feature using Composer across 5+ files
3. **AI Debugging:** Encounter a bug and let Cursor help debug it
4. **Worktrees Setup (if time):** Show `.cursor/worktrees.json` config for automated environment setup
5. **One-click Deploy:** Push to GitHub and watch Vercel auto-deploy
6. **Live Production:** Show the app running in production

---

## 📝 Talking Points

- **Cursor's advantage:** Not just autocomplete - it's a thinking partner
- **Agent Window is game-changing:** Handles complex, multi-step tasks autonomously
- **Worktrees enable parallel development:** Isolated environments with automated setup
- **Vercel integration:** Seamless deployment from GitHub
- **Speed:** Build in minutes what would take hours
- **Best practices:** Still need to review AI code, understand what it generates

---

## 🔗 Resources to Share

- **Cursor Documentation:** [docs.cursor.com](https://docs.cursor.com/)
- **Cursor Quickstart:** [docs.cursor.com/en/get-started/quickstart](https://docs.cursor.com/en/get-started/quickstart)
- **Background Agents (Agent Window):** [docs.cursor.com/background-agents](https://docs.cursor.com/background-agents)
- **Vercel Documentation:** [vercel.com/docs](https://vercel.com/docs)
- **Project GitHub repo:** [link]
- **Cursor keyboard shortcuts cheat sheet**

---

## ⚠️ Backup Plan

- If deployment fails: Show troubleshooting with Cursor's help
- If agent gets stuck: Demonstrate how to guide it with better prompts
- If time runs short: Focus on Agent Window + deployment, skip advanced features
