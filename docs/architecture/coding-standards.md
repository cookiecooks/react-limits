# Coding Standards - React Hooks Educational Demo

**Project:** react-limits  
**Purpose:** Document current coding patterns and standards  
**Last Updated:** October 31, 2025

---

## Overview

This document captures the ACTUAL coding patterns used in the react-limits project. These are not aspirational standards but the real patterns found in the codebase. For an educational project, consistency and clarity are prioritized over advanced patterns.

---

## React Patterns

### Component Definition

**Current Pattern:** Function components with TypeScript

\\\	ypescript
// Standard pattern used throughout
export default function ComponentName() {
  return <div>...</div>;
}

// With props (typed inline)
export default function ComponentName({ prop }: { prop: string }) {
  return <div>{prop}</div>;
}
\\\

**Assessment:**
-  Consistent use of function components
-  Default exports for all components
-  Props typed inline (no separate interface/type definitions)
-  Return type annotations inconsistent (\React.ReactElement\ sometimes used)

**Recommendation for Enhancement:**
- Consider extracting prop types for larger components
- Consistent return type annotations (optional for educational code)

---

### Hooks Usage

#### useState Pattern

\\\	ypescript
// Explicit type annotation
const [count, setCount] = useState<number>(0);

// Type inference
const [count, setCount] = React.useState(0);
\\\

**Observations:**
- Mix of \React.useState\ and direct \useState\ imports
- Type annotations sometimes explicit, sometimes inferred
- Functional updates used: \setCount(c => c + 1)\

#### useRef Pattern

\\\	ypescript
const refCounter = useRef(10);  // Type inferred as MutableRefObject<number>
\\\

**Observations:**
- Simple value storage pattern
- No DOM ref usage in current demos
- \.current\ access pattern clearly demonstrated

#### useEffect Pattern

\\\	ypescript
// Three patterns demonstrated:

// 1. Mount-only
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
}, []);

// 2. Every render
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
});

// 3. Dependency-based
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
}, [dependency]);
\\\

**Observations:**
-  Proper cleanup functions demonstrated
-  All three dependency patterns shown
-  Educational comments explaining each pattern

#### useMemo Pattern

\\\	ypescript
// Memoize expensive computation
const value = React.useMemo(() => {
  return expensive(n);
}, [n]);

// Memoize object (commented example in memoDemo.tsx)
const propObjectUseMemo = useMemo(() => ({ name: "Bob" }), []);
\\\

**Observations:**
- Clear dependency array usage
- Computation function returned explicitly
- Educational comments explaining purpose

#### useCallback Pattern

\\\	ypescript
// Memoize function reference
const handleClick = React.useCallback(() => {
  console.log("Clicked");
}, []);
\\\

**Observations:**
- Used with \React.memo\ child components
- Empty dependency arrays (stable references)
- Clear comparison with non-memoized functions

#### React.memo Pattern

\\\	ypescript
const ChildComponent = React.memo(function ChildComponent({ prop }: { prop: string }) {
  return <div>{prop}</div>;
});
\\\

**Observations:**
- Named function expressions (good for debugging)
- Inline prop typing
- Used to demonstrate re-render prevention

---

### Import Patterns

#### React Imports

\\\	ypescript
// Pattern 1: Named imports
import { useState, useRef, useEffect } from "react";

// Pattern 2: Namespace import
import React from "react";
// Then use: React.useState, React.useMemo, etc.
\\\

**Inconsistency:**
-  Mixed import styles across components
- Some use named imports, some use \React.\ prefix
- No enforced standard

**Recommendation:**
- Choose one style and apply consistently
- Named imports are more common in modern React

#### Router Imports

\\\	ypescript
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
\\\

**Assessment:**  Consistent named imports

#### CSS Imports

\\\	ypescript
import "./App.css";
import "./index.css";
\\\

**Assessment:**  Standard CSS import pattern

---

## TypeScript Patterns

### Type Annotations

**Current Usage:**
- Explicit for complex types: \useState<number>(0)\
- Inferred for simple types: \useState(0)\
- Props: Inline object types \{ prop: string }\
- Return types: Rarely specified

**Example Patterns:**

\\\	ypescript
// Explicit type
const [count, setCount] = useState<number>(0);

// Inferred type
const [toggle, setToggle] = useState(false);  // boolean inferred

// Props typing (inline)
function Component({ name }: { name: string }) {
  // ...
}

// Return type annotation (occasional)
export default function Component(): React.ReactElement {
  // ...
}
\\\

### Type Safety

**Assessment:**
-  TypeScript strict mode enabled
-  No \ny\ types found
-  Props properly typed
-  Some type inference relied upon heavily

---

## Styling Patterns

### Inline Styles

**Current Pattern:** JavaScript objects for styles

\\\	ypescript
// Direct inline
<div style={{ padding: 12, fontFamily: "sans-serif" }}>

// Reusable style object
const linkStyle: React.CSSProperties = {
  padding: "8px 12px",
  textDecoration: "none",
  color: "#0366d6",
  borderRadius: 4,
};
<Link to="/" style={linkStyle}>
\\\

**Observations:**
-  Simple and self-contained
-  \React.CSSProperties\ type used (NavBar)
-  Inconsistent units (px vs unitless numbers)
-  No shared style constants or theme

### CSS Files

**Global Styles:** \index.css\ and \App.css\

**Assessment:**
-  Mix of Vite template styles (unused)
-  Dark mode color scheme by default
-  Will be refactored with Material-UI

---

## Console Logging Patterns

### Educational Logging

Console logging is **intentionally extensive** for educational purposes:

\\\	ypescript
// Component render tracking
console.log("### ComponentName render");
console.log("### Parent rendered");

// Effect lifecycle tracking
console.log("Mount-only --> EFFECT");
console.log("Mount-only --> CLEAN-UP");

// Performance tracking
console.log(\expensive(\) took \ ms\);

// Re-render detection
console.log("Child rendered");
\\\

**Pattern Observations:**
-  Descriptive messages
-  Emojis for visual distinction
-  Performance measurements formatted
-  Clear lifecycle labels

**Assessment:**
-  Excellent for educational purposes
-  Would need removal/gating for production
-  Consider adding visual console indicators in UI

---

## Code Organization

### File Structure

**Pattern:** One component per file, default export

\\\	ypescript
// Component file structure:
import { hooks } from "react";
import { other imports };

// Helper components (if any)
const Helper = () => { ... };

// Main component
export default function MainComponent() {
  // Hooks
  // Event handlers
  // Render
}
\\\

### Component Composition

**Current Pattern:** Mostly flat, minimal nesting

**Observations:**
-  Simple component trees
-  Minimal prop drilling
-  Self-contained demos
- No shared components (yet)

---

## Naming Conventions

### Components

**Pattern:** PascalCase
-  \StateRefDemo\, \UseEffectDemo\, \NavBar\
-  Exception: \memoDemo.tsx\ (should be \MemoDemo\)

### Variables & Functions

**Pattern:** camelCase

\\\	ypescript
const [count, setCount] = useState(0);
const handleClick = () => { ... };
const incrementRef = () => { ... };
\\\

**Assessment:**  Consistent

### Constants

**Pattern:** camelCase (no SCREAMING_SNAKE_CASE found)

\\\	ypescript
const propObject = { name: "Bob" };
const refCounter = useRef(10);
\\\

### Event Handlers

**Pattern:** \handle*\ prefix

\\\	ypescript
const handleClickWithout = () => { ... };
const handleClickWith = React.useCallback(() => { ... }, []);
\\\

**Assessment:**  Clear naming convention

---

## JSX Patterns

### Conditional Rendering

**Not heavily used** in current demos (simple always-visible UI)

### Iteration/Lists

**Not used** in current demos

### Event Handlers

**Pattern:** Inline arrow functions or named handlers

\\\	ypescript
// Inline with updater function
<button onClick={() => setCount(c => c + 1)}>

// Named handler
<button onClick={handleClick}>

// Inline with immediate value
<button onClick={() => setCount(count + 1)}>
\\\

**Assessment:**
-  Mix of patterns for educational demonstration
-  Functional updates used: \setCount(c => c + 1)\

---

## Comments & Documentation

### Code Comments

**Current Pattern:** Minimal inline comments, mostly educational

\\\	ypescript
// 1) Mount-only effect  runs once after first render
useEffect(() => { ... }, []);

//  New function every render (no useCallback)
const handleClickWithout = () => { ... };

// Passes a new object on each render
// Try changing to \propObjectUseMemo\ to see the difference
<ChildObjProp info={propObject} />
\\\

**Assessment:**
-  Educational annotations
-  Emoji indicators ( )
-  Inline suggestions for learners

### JSX Comments

\\\	sx
{/* Passes a new object on each render 
  Try changing to \propObjectUseMemo\ to see the difference
*/}
\\\

**Assessment:**  Used where helpful for learners

---

## Performance Patterns

### Memoization

**Used intentionally** for educational demonstration:
- \React.memo()\ for child components
- \useMemo()\ for expensive computations
- \useCallback()\ for function stability

**Educational Focus:**
- Clear "with" vs "without" comparisons
- Console logging to show behavior
- Performance timing for expensive operations

### Performance Measurement

\\\	ypescript
const start = performance.now();
// ... work ...
const end = performance.now();
console.log(\	ook \ ms\);
\\\

**Assessment:**  Excellent for demonstrating performance impact

---

## Error Handling

### Current State

**No error handling** present in current demos:
- No try-catch blocks
- No error boundaries
- No validation

**Assessment:**
-  Acceptable for simple demos
-  May need error boundaries for enhanced UI
-  Consider adding for production-like examples

---

## Testing

### Current State

**No tests** in current codebase

**Assessment:**
-  Acceptable for initial educational project
-  Could add tests as educational examples
-  Vitest + React Testing Library would align with stack

---

## Accessibility

### Current State

**Minimal accessibility** considerations:
- Semantic HTML used: \<button>\, \<nav>\, \<main>\
- No ARIA attributes
- No keyboard navigation handling
- No focus management

**Assessment:**
-  Should improve for workshop/production use
-  Material-UI will provide accessible components

---

## Code Quality

### ESLint Configuration

**Rules Enforced:**
- React hooks rules (dependencies, order)
- TypeScript rules
- React refresh rules

**Assessment:**  Standard React + TS linting

### Code Consistency

**Current State:**
-  Mixed \React.useState\ vs \useState\ imports
-  Inconsistent return type annotations
-  One filename casing inconsistency (\memoDemo.tsx\)
-  Consistent JSX formatting
-  Consistent naming conventions

---

## Issues & Technical Debt

### Current Issues

1. **Filename Inconsistency**
   - \memoDemo.tsx\ should be \MemoDemo.tsx\
   - Impact: Low (works fine, just inconsistent)

2. **Import Style Mixing**
   - Some files use \React.useState\, others use \useState\
   - Impact: Low (aesthetic only)

3. **Unused Vite Template Code**
   - \App.css\ contains logo animations not used
   - Impact: Low (tiny bundle size impact)

4. **Dark Mode Default**
   - \index.css\ sets dark background by default
   - Impact: Medium (not ideal for workshop presentations)

5. **No Shared Components**
   - Each demo has inline styles
   - Impact: Low for current scope

### No Critical Issues Found 

---

## Best Practices Observed

###  Good Patterns

1. **Simple, readable code** - Perfect for educational purposes
2. **Extensive console logging** - Shows React behavior clearly
3. **Side-by-side comparisons** - Great for learning (with/without patterns)
4. **Self-contained components** - Easy to understand independently
5. **TypeScript usage** - Type safety without over-engineering
6. **Functional updates** - \setState(prev => ...)\ used appropriately

###  Areas for Enhancement

1. **UI Polish** - Add Material-UI components (planned)
2. **Consistent Imports** - Standardize React import style
3. **Visual Indicators** - Add UI feedback for re-renders (beyond console)
4. **Code Display** - Show code snippets in UI alongside demos
5. **Accessibility** - Improve keyboard navigation and ARIA

---

## Recommendations for Enhancement Phase

### High Priority

1.  **Add Material-UI** - Minimalist component library
2.  **Fix Dark Mode** - Light background for workshops
3.  **Rename \memoDemo.tsx\** to \MemoDemo.tsx\
4.  **Consistent Component Structure** - Shared layout components

### Medium Priority

1. **Standardize Imports** - Choose \useState\ vs \React.useState\
2. **Add Visual Re-render Indicators** - Flash/highlight on component render
3. **Code Display** - Show source code in UI
4. **Accessibility** - ARIA labels, keyboard navigation

### Low Priority

1. **Add Tests** - As educational examples
2. **Error Boundaries** - For robustness
3. **Path Aliases** - \@/components\ instead of \./components\

---

## Conclusion

The current coding standards are **well-suited for an educational project**:
-  Simple and readable
-  Consistent (mostly)
-  Properly typed
-  Educational focus clear

The enhancement phase should **maintain simplicity** while adding polish through Material-UI and addressing minor inconsistencies.

**Key Principle:** Code clarity > clever patterns (for educational purposes)
