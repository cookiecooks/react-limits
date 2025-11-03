# Source Tree - React Hooks Educational Demo

**Project:** react-limits  
**Purpose:** Document project structure and file organization  
**Last Updated:** October 31, 2025

---

## Project Root Structure

\\\
react-limits/
 .ai/                      # AI workflow and planning documents
    workflow-plan.md      # Current enhancement workflow plan
 .bmad-core/               # BMad methodology configuration and agents
 .github/                  # GitHub configuration (if any)
 .vscode/                  # VS Code workspace settings
 dist/                     # Production build output (generated)
 docs/                     # Project documentation
    architecture/         # Architecture documents
        tech-stack.md     # Technology stack analysis
 node_modules/             # Dependencies (generated)
 public/                   # Static assets
 src/                      # Application source code  PRIMARY
    assets/               # Images, fonts, etc.
    components/           # React components (demos)
    App.css               # Main app styles
    App.tsx               # Root application component
    index.css             # Global styles
    main.tsx              # Application entry point
 .gitignore                # Git ignore rules
 eslint.config.js          # ESLint configuration
 index.html                # HTML template
 package.json              # Dependencies and scripts
 package-lock.json         # Locked dependency versions
 README.md                 # Project readme
 tsconfig.json             # Base TypeScript config
 tsconfig.app.json         # App TypeScript config
 tsconfig.node.json        # Node/Vite TypeScript config
 vite.config.ts            # Vite build configuration
\\\

---

## Source Code Structure (src/)

### Entry Points

#### main.tsx - Application Bootstrap
**Purpose:** Entry point that mounts React app to DOM  
**Key Responsibilities:**
- Import global styles (\index.css\)
- Render \<App />\ component to \#root\
- React 19 root API usage

**File Location:** \src/main.tsx\

#### App.tsx - Root Component
**Purpose:** Main application shell with routing  
**Key Responsibilities:**
- Setup React Router (\BrowserRouter\)
- Define all demo routes
- Render \<NavBar />\ component
- Provide main content area

**File Location:** \src/App.tsx\  
**Routes Defined:**
- \/\  Home page
- \/memo-demo\  React.memo demo
- \/state-ref\  useState vs useRef demo
- \/use-effect\  useEffect lifecycle demo
- \/use-memo\  useMemo performance demo
- \/use-callback\  useCallback optimization demo

---

### Components Directory (src/components/)

All demo components are self-contained, educational examples of React hooks.

#### NavBar.tsx
**Purpose:** Sticky navigation bar for demo access  
**Type:** Layout/Navigation component  
**Styling:** Inline styles (minimal CSS)  
**Dependencies:** \eact-router-dom\ (Link)  
**Educational Value:** N/A (utility component)

**Key Features:**
- Sticky positioning
- Links to all demos
- Simple styling

---

#### StateRefDemo.tsx
**Purpose:** Demonstrate difference between useState and useRef  
**Hook Focus:** \useState\, \useRef\  
**Educational Concept:** State triggers re-renders, refs don't

**Key Code Patterns:**
\\\	ypescript
const [count, setCount] = useState<number>(0);  // Re-renders
const refCounter = useRef(10);                   // No re-render
\\\

**Console Logging:** "### StateRefDemo render" to show re-render behavior  
**UI Elements:**
- State counter with button (triggers re-render)
- Ref counter with button (no re-render)

**File Location:** \src/components/StateRefDemo.tsx\

---

#### UseEffectDemo.tsx
**Purpose:** Demonstrate useEffect lifecycle variations  
**Hook Focus:** \useEffect\ (3 patterns)  
**Educational Concept:** Effect timing and cleanup functions

**Three Effect Patterns Demonstrated:**
1. **Mount-only effect** (\[]\ deps) - Runs once on mount
2. **Every render effect** (no deps) - Runs after every render
3. **Dependency-based effect** (\[count]\) - Runs when dependencies change

**Console Logging:** Extensive logging to show effect timing:
- "Mount-only --> EFFECT / CLEAN-UP"
- "Every RENDER --> EFFECT / CLEAN-UP"
- "Dependency Array --> EFFECT / CLEAN UP"

**UI Elements:**
- Count display
- Increment/Decrement buttons

**File Location:** \src/components/UseEffectDemo.tsx\

**Educational Notes:**
- Document.title manipulation in cleanup
- All three patterns in one demo for comparison

---

#### memoDemo.tsx
**Purpose:** Demonstrate React.memo to prevent unnecessary re-renders  
**Hook Focus:** \React.memo\, \useMemo\ (commented)  
**Educational Concept:** Memoization of components, object reference equality

**Components Defined:**
- \ChildStringProp\ - Memoized child with string prop (no re-render)
- \ChildObjProp\ - Memoized child with object prop (re-renders due to new object)

**Key Educational Pattern:**
\\\	ypescript
const propObject = { name: "Bob" };  // New object every render!
// const propObjectUseMemo = useMemo(() => ({ name: "Bob" }), []);  // Solution (commented)
\\\

**Console Logging:**
- "Child String Prop rendered"
- "Child Prop Object rendered"

**File Location:** \src/components/memoDemo.tsx\

**Educational Notes:**
- Shows why React.memo alone isn't enough for object props
- Commented useMemo solution for instructor to reveal
- Demonstrates object reference equality importance

---

#### UseMemoDemo.tsx
**Purpose:** Demonstrate useMemo for expensive computations  
**Hook Focus:** \useMemo\  
**Educational Concept:** Memoization to skip expensive recalculations

**Components Defined:**
- \WithoutMemo\ - Recalculates expensive function every render
- \WithMemo\ - Uses useMemo to cache result

**Expensive Function:**
\\\	ypescript
function expensive(n: number) {
  // Simulates 20-40 million iterations
  // Logs execution time to console
  return n * 2;
}
\\\

**Console Logging:**
- "expensive(N) took XX.XX ms" - Performance timing
- "WithoutMemo: computing for N"
- "WithMemo: computing for N"

**UI Elements:**
- Increase n button - Changes computation input
- Re-render parent button - Forces re-render without changing n
- Side-by-side comparison of both approaches

**File Location:** \src/components/UseMemoDemo.tsx\

**Educational Notes:**
- Uses \performance.now()\ to measure computation time
- Clear console output shows when computation runs
- Parent re-render demonstrates useMemo caching

---

#### UseCallbackDemo.tsx
**Purpose:** Demonstrate useCallback to stabilize function references  
**Hook Focus:** \useCallback\, \React.memo\  
**Educational Concept:** Function reference stability for memoized children

**Components Defined:**
- \Child\ - Memoized child component that logs re-renders
- Parent with two callback patterns

**Callback Patterns:**
\\\	ypescript
//  New function every render
const handleClickWithout = () => { /* ... */ };

//  Stable function reference
const handleClickWith = React.useCallback(() => { /* ... */ }, []);
\\\

**Console Logging:**
- "### Parent rendered"
- "### Child rendered"
- Click handler messages

**UI Elements:**
- Increase count button - Triggers parent re-render
- Toggle button - Another state change trigger
- Side-by-side Child components (with/without useCallback)

**File Location:** \src/components/UseCallbackDemo.tsx\

**Educational Notes:**
- Shows useCallback + React.memo combination
- Demonstrates function reference equality
- Clear visual comparison of re-render behavior

---

## Styling Structure

### index.css - Global Styles
**Purpose:** Base styles and CSS resets  
**Key Features:**
- System fonts (\system-ui, Avenir, Helvetica, Arial\)
- Dark mode color scheme (\color-scheme: light dark\)
- Base typography and button styles
- Full viewport height setup

**Assessment:** 
-  Uses dark background by default
-  Will need refinement for educational/workshop use

### App.css - App-specific Styles
**Purpose:** Root component styles  
**Key Features:**
- Logo animations (not currently used)
- Card padding
- Center-aligned layout

**Assessment:**
-  Contains unused Vite template styles
-  Likely to be refactored during enhancement

### Component Styles
**Current Approach:** Inline \style\ objects in JSX  
**Assessment:**
-  Simple and self-contained
-  Easy to understand for learners
-  Inconsistent spacing/sizing across demos
-  Will transition to Material-UI components

---

## Build & Configuration Files

### ite.config.ts
**Purpose:** Vite build configuration  
**Contents:** Minimal config with React plugin  
**Notes:** No custom configuration needed

### 	sconfig.json & Related
**Purpose:** TypeScript compiler configuration  
**Files:**
- \	sconfig.json\ - Base config
- \	sconfig.app.json\ - App code config (strict mode)
- \	sconfig.node.json\ - Vite config file types

### eslint.config.js
**Purpose:** ESLint linting rules  
**Key Rules:**
- React hooks rules enforced
- React refresh rules
- TypeScript-aware linting

### package.json
**Purpose:** Dependencies and scripts  
**Key Scripts:**
- \dev\ - Development server
- \uild\ - Production build
- \preview\ - Preview build
- \lint\ - Run linting

---

## Asset Directories

### public/
**Purpose:** Static assets served as-is  
**Current Contents:** Likely minimal or empty  
**Usage:** Images, favicons, etc.

### src/assets/
**Purpose:** Assets processed by Vite  
**Current Contents:** Unknown/minimal  
**Usage:** Images imported in components

---

## Documentation Structure

### .ai/
**Purpose:** AI-assisted workflow planning  
**Key Files:**
- \workflow-plan.md\ - Current enhancement workflow

### docs/
**Purpose:** Project documentation  
**Structure:**
\\\
docs/
 architecture/
    tech-stack.md         # Technology analysis
    source-tree.md        # This file
    coding-standards.md   # Coding patterns (to be created)
\\\

**Planned Additions:**
- \prd.md\ - Product requirements
- \ront-end-spec.md\ - UI/UX specification
- \rchitecture.md\ - Enhanced architecture plan

---

## File Naming Conventions

### Components
- **Pattern:** PascalCase with \.tsx\ extension
- **Examples:** \StateRefDemo.tsx\, \UseMemoDemo.tsx\, \NavBar.tsx\
- **Inconsistency:** \memoDemo.tsx\ (should be \MemoDemo.tsx\)

### Other Files
- **Config:** kebab-case (\ite.config.ts\, \eslint.config.js\)
- **Styles:** kebab-case (\index.css\) or PascalCase (\App.css\)
- **Entry:** camelCase (\main.tsx\)

---

## Module Import Patterns

### Relative Imports
\\\	ypescript
import StateRef from "./components/StateRefDemo";
import NavBar from "./components/NavBar";
\\\

**Assessment:**
-  Simple and direct
-  No path aliases configured
-  Could add \@/\ alias for cleaner imports

### Style Imports
\\\	ypescript
import "./App.css";
import "./index.css";
\\\

### Library Imports
\\\	ypescript
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useRef, useEffect, useMemo, useCallback } from "react";
\\\

---

## Growth & Scalability

### Current Scale
- **Components:** 6 (5 demos + 1 navigation)
- **Routes:** 6
- **LOC (estimated):** ~500 total
- **Complexity:** Low (intentionally simple)

### Planned Changes
- Add shared UI components (Material-UI based)
- Potentially refactor into subdirectories:
  - \src/components/demos/\ - Demo components
  - \src/components/layout/\ - Layout components
  - \src/components/shared/\ - Reusable UI components

### Scalability Assessment
-  Current structure works well for 5-10 demos
-  Easy to add new demo components
-  May need reorganization if exceeding 15+ demos
-  No performance concerns

---

## Key Files Quick Reference

| File | Purpose | Importance | Modify Frequency |
|------|---------|------------|------------------|
| \src/main.tsx\ | Entry point | High | Rarely |
| \src/App.tsx\ | Router setup | High | When adding routes |
| \src/components/NavBar.tsx\ | Navigation | Medium | When adding demos |
| \src/components/*Demo.tsx\ | Demo components | High | During enhancement |
| \src/index.css\ | Global styles | Medium | During UI enhancement |
| \package.json\ | Dependencies | High | When adding libraries |
| \ite.config.ts\ | Build config | Low | Rarely |

---

## Conclusion

The project structure is **simple, flat, and educational-focused**. It prioritizes:
- Easy navigation for learners
- Self-contained demo components
- Minimal abstraction
- Clear file purposes

The planned Material-UI enhancement will maintain this simplicity while adding polish.
