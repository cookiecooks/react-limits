# 9. Code Quality Standards

## 9.1 TypeScript Standards

**Type Safety Requirements:**
- All components must have explicit return types: \React.ReactElement\
- All props must be typed (inline or interface)
- No \ny\ types (use \unknown\ if truly dynamic)
- Strict mode compliance

**Example:**
\\\	ypescript
interface DemoLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function DemoLayout({
  title,
  description,
  children
}: DemoLayoutProps): React.ReactElement {
  return <Container>...</Container>;
}
\\\

---

## 9.2 Component Standards

**Naming Conventions:**
- PascalCase for components: \AppNavBar\, \DemoLayout\
- Descriptive names: \StateRefDemo\ not \Demo1\
- Consistent suffixes: \*Demo\ for demo components

**File Organization:**
- One component per file
- Component name matches filename
- Default exports for components

**Import Organization:**
\\\	ypescript
// 1. React imports
import React from 'react';

// 2. Third-party imports (MUI)
import { Container, Card, Typography } from '@mui/material';

// 3. Internal imports
import DemoLayout from './layout/DemoLayout';

// 4. Types (if separate)
import type { DemoProps } from './types';
\\\

---

## 9.3 Educational Code Standards

**Simplicity Rules:**
- Prefer simple patterns over clever ones
- Clear variable names: \stateCounter\, \efCounter\
- Avoid complex abstractions
- Single responsibility per component
- Limit nesting depth (max 3-4 levels)

**Console Logging Standards:**
- Descriptive log messages
- Include component name: \"[StateRefDemo] State updated"\
- Log before and after state changes
- Include relevant values in logs

**Comment Standards:**
- Explain WHY, not WHAT
- Highlight educational points
- Example: \// This triggers a re-render because useState was called\

---
