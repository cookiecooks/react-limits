# 5. Styling Architecture

## 5.1 Styling Approach

**Primary Strategy:** MUI \sx\ prop for all styling

**Rationale:**
- Type-safe styling with TypeScript
- Access to theme values (spacing, colors, breakpoints)
- Scoped to component (no global CSS conflicts)
- No separate CSS files to maintain
- Consistent with MUI documentation and best practices

**Example:**
\\\	sx
<Box sx={{ mt: 3, mb: 2, p: 2 }}>  // margin-top: 24px, etc.
  <Typography sx={{ color: 'text.secondary' }}>
    Helper text
  </Typography>
</Box>
\\\

---

## 5.2 Theme Configuration

**Approach:** Use MUI default theme (no customization)

**Theme File:** \src/theme.ts\ (OPTIONAL - for future extensibility)

\\\	ypescript
import { createTheme } from '@mui/material/styles';

// Use default theme - no customization for MVP
export const theme = createTheme({
  // Empty config = MUI defaults
  // Future: Add custom colors, typography if needed
});
\\\

**Usage in App.tsx:**
\\\	sx
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        {/* ... */}
      </BrowserRouter>
    </ThemeProvider>
  );
}
\\\

**Why Theme File if Using Defaults?**
- Easy to add customization later without refactoring
- Centralized place for future theme changes
- Explicit about using Material-UI theme system

---

## 5.3 Global Styles

**File:** \src/index.css\

**Strategy:** MINIMAL - Only CSS reset/normalization

\\\css
/* Minimal global styles - MUI CssBaseline handles most */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
}
\\\

**Deprecate:** \src/App.css\ - No longer needed with MUI styling

---

## 5.4 Component-Level Styling Patterns

**Pattern 1: Spacing with \sx\ prop**
\\\	sx
<Box sx={{ mt: 2, mb: 4 }}>  // Use theme spacing(2), spacing(4)
  <Typography>Content</Typography>
</Box>
\\\

**Pattern 2: Responsive Styles**
\\\	sx
<Box sx={{
  p: { xs: 2, sm: 3, md: 4 }  // Responsive padding
}}>
  <Typography>Content</Typography>
</Box>
\\\

**Pattern 3: Theme-aware Colors**
\\\	sx
<Typography sx={{ color: 'text.secondary' }}>
  Helper text
</Typography>
\\\

**Pattern 4: Reusable Styles**
\\\	sx
const cardStyle = {
  p: 2,
  elevation: 1,
  borderRadius: 2
};

<Paper sx={cardStyle}>
  <Typography>Content</Typography>
</Paper>
\\\

---
