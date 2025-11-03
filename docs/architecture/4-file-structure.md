# 4. File Structure

## 4.1 Current vs Enhanced Structure

**Current Structure:**
\\\
src/
  components/
    NavBar.tsx
    StateRefDemo.tsx
    UseEffectDemo.tsx
    memoDemo.tsx
    UseMemoDemo.tsx
    UseCallbackDemo.tsx
  App.tsx
  App.css
  index.css
  main.tsx
\\\

**Enhanced Structure:**
\\\
src/
  components/
    layout/                    # NEW - Shared layout components
      AppNavBar.tsx           # NEW - MUI navigation bar
      DemoLayout.tsx          # NEW - Reusable demo wrapper
      ComparisonGrid.tsx      # NEW - Optional side-by-side layout
    StateRefDemo.tsx          # ENHANCED - Wrapped with MUI
    UseEffectDemo.tsx         # ENHANCED - Wrapped with MUI
    memoDemo.tsx              # ENHANCED - Wrapped with MUI
    UseMemoDemo.tsx           # ENHANCED - Wrapped with MUI
    UseCallbackDemo.tsx       # ENHANCED - Wrapped with MUI
  pages/                       # NEW - Page components
    Home.tsx                  # NEW - Extracted from App.tsx
  App.tsx                     # ENHANCED - Add ThemeProvider
  App.css                     # DEPRECATED - Replaced by MUI
  index.css                   # MINIMAL - Only global resets
  main.tsx                    # MINIMAL CHANGES - Add CssBaseline
  theme.ts                    # NEW - Optional MUI theme config
\\\

## 4.2 File Organization Rationale

**Why \components/layout/\ folder?**
- Clear separation of layout components from demo components
- Easy to locate shared UI patterns
- Reduces clutter in main components folder

**Why \pages/\ folder?**
- Semantic distinction between route components and UI components
- Future scalability if more pages are added
- Common React pattern developers expect

**Why keep demo components in \components/\?**
- Educational focus - these are the "stars" of the project
- Maintains some existing file paths (less disruptive)
- Clear that these are reusable educational components

---
