# 3. Component Specifications

## 3.1 New Shared Layout Components

### AppNavBar Component

**Purpose:** Sticky navigation bar with Material-UI styling

**Location:** \src/components/layout/AppNavBar.tsx\ (NEW)

**Dependencies:**
- \@mui/material/AppBar\
- \@mui/material/Toolbar\
- \@mui/material/Button\
- \@mui/material/Typography\
- \eact-router-dom\ (Link)

**Interface:**
\\\	ypescript
// No props needed - static navigation
export default function AppNavBar(): React.ReactElement
\\\

**Structure:**
\\\	sx
<AppBar position="sticky" color="default" elevation={1}>
  <Toolbar>
    <Typography variant="h6" component={Link} to="/">
      React Hooks Demo
    </Typography>
    <Box sx={{ flexGrow: 1 }} />
    <Button component={Link} to="/state-ref">State & Ref</Button>
    <Button component={Link} to="/use-effect">useEffect</Button>
    <Button component={Link} to="/memo-demo">React.memo</Button>
    <Button component={Link} to="/use-memo">useMemo</Button>
    <Button component={Link} to="/use-callback">useCallback</Button>
  </Toolbar>
</AppBar>
\\\

**Styling Approach:**
- Use MUI \sx\ prop for spacing
- No custom CSS needed
- Responsive spacing with MUI breakpoints

**Replaces:** Current \NavBar.tsx\ component

---

### DemoLayout Component

**Purpose:** Reusable layout wrapper for all demo pages

**Location:** \src/components/layout/DemoLayout.tsx\ (NEW)

**Dependencies:**
- \@mui/material/Container\
- \@mui/material/Card\
- \@mui/material/CardContent\
- \@mui/material/Typography\

**Interface:**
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
}: DemoLayoutProps): React.ReactElement
\\\

**Structure:**
\\\	sx
<Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
  <Card elevation={2}>
    <CardContent>
      <Typography variant="h4" component="h1" gutterBottom>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" paragraph>
          {description}
        </Typography>
      )}
      <Box sx={{ mt: 3 }}>
        {children}
      </Box>
    </CardContent>
  </Card>
</Container>
\\\

**Usage Pattern:**
\\\	sx
// In each demo component
export default function StateRefDemo() {
  // ... hook logic ...
  
  return (
    <DemoLayout 
      title="useState vs useRef" 
      description="Observe console to see re-render behavior"
    >
      {/* Demo-specific content */}
    </DemoLayout>
  );
}
\\\

**Benefits:**
- Consistent spacing and styling
- Single place to adjust card appearance
- Reduces code duplication across 5 demos

---

### ComparisonGrid Component (Optional)

**Purpose:** Side-by-side comparison layout for useMemo/useCallback demos

**Location:** \src/components/layout/ComparisonGrid.tsx\ (NEW - OPTIONAL)

**Dependencies:**
- \@mui/material/Grid\
- \@mui/material/Paper\
- \@mui/material/Typography\

**Interface:**
\\\	ypescript
interface ComparisonGridProps {
  leftTitle: string;
  leftContent: React.ReactNode;
  rightTitle: string;
  rightContent: React.ReactNode;
}

export default function ComparisonGrid({
  leftTitle,
  leftContent,
  rightTitle,
  rightContent
}: ComparisonGridProps): React.ReactElement
\\\

**Structure:**
\\\	sx
<Grid container spacing={3}>
  <Grid item xs={12} sm={6}>
    <Paper elevation={1} sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        {leftTitle}
      </Typography>
      {leftContent}
    </Paper>
  </Grid>
  <Grid item xs={12} sm={6}>
    <Paper elevation={1} sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        {rightTitle}
      </Typography>
      {rightContent}
    </Paper>
  </Grid>
</Grid>
\\\

**Note:** Optional enhancement. Can use plain Grid in demos if preferred for simplicity.

---

## 3.2 Enhanced Demo Components

### Home Component (App.tsx)

**Current State:** Inline component with basic styles  
**Enhancement Strategy:** Extract to separate file, wrap with DemoLayout

**New Location:** \src/pages/Home.tsx\ (NEW)

**Structure:**
\\\	sx
export default function Home() {
  return (
    <DemoLayout title="React Hooks Demo">
      <Typography variant="body1" paragraph>
        Welcome to the React Hooks educational demo. This application 
        demonstrates React hooks usage, limitations, and best practices.
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        <strong>Tip:</strong> Open your browser console to observe React 
        behavior during demos.
      </Typography>
      <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
        Available Demos:
      </Typography>
      <ul>
        <li>State vs Ref - Compare useState and useRef behavior</li>
        <li>useEffect Lifecycle - Three useEffect patterns</li>
        <li>React.memo - Component memoization</li>
        <li>useMemo Performance - Expensive computation optimization</li>
        <li>useCallback Optimization - Function reference stability</li>
      </ul>
    </DemoLayout>
  );
}
\\\

---

### StateRefDemo Component

**Current File:** \src/components/StateRefDemo.tsx\  
**Enhancement Strategy:** Wrap content with DemoLayout, replace inline styles with MUI components

**Hook Logic:** NO CHANGES (preserve educational content)

**UI Changes:**
- Wrap with \<DemoLayout>\
- Replace \<div>\ with \<Stack>\ for vertical layout
- Replace \<button>\ with MUI \<Button variant="contained">\
- Replace \<p>\ with \<Typography variant="body1">\
- Add \<Box>\ for spacing

**Example Structure:**
\\\	sx
export default function StateRefDemo() {
  const [stateCounter, setStateCounter] = React.useState(10);
  const refCounter = React.useRef(10);
  
  // Console logs unchanged
  
  return (
    <DemoLayout 
      title="useState vs useRef"
      description="Click buttons and watch the console to see re-render differences"
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="body1">
            State Counter: {stateCounter}
          </Typography>
          <Typography variant="body1">
            Ref Counter: {refCounter.current}
          </Typography>
        </Box>
        
        <Stack direction="row" spacing={2}>
          <Button 
            variant="contained" 
            onClick={() => setStateCounter(s => s + 1)}
          >
            Increment State
          </Button>
          <Button 
            variant="contained"
            onClick={() => {
              refCounter.current += 1;
              console.log("Ref updated (no re-render):", refCounter.current);
            }}
          >
            Increment Ref
          </Button>
        </Stack>
        
        <Typography variant="caption" color="text.secondary">
          Note: Ref updates don't trigger re-renders
        </Typography>
      </Stack>
    </DemoLayout>
  );
}
\\\

---

### UseEffectDemo Component

**Current File:** \src/components/UseEffectDemo.tsx\  
**Enhancement Strategy:** Similar to StateRefDemo

**Hook Logic:** NO CHANGES (preserve 3 useEffect patterns)

**UI Changes:**
- Wrap with \<DemoLayout>\
- Replace inline styles with MUI spacing
- Use \<ButtonGroup>\ for related buttons (optional)
- Use \<Divider>\ to separate three effect patterns
- Replace text elements with \<Typography>\

**Structure Pattern:**
\\\	sx
<DemoLayout title="useEffect Lifecycle" description="...">
  <Stack spacing={4}>
    {/* Pattern 1: Mount-only effect */}
    <Box>
      <Typography variant="h6">Mount-only Effect</Typography>
      <Typography variant="body1">Count: {count}</Typography>
      <Button variant="contained" onClick={...}>Increment</Button>
    </Box>
    
    <Divider />
    
    {/* Pattern 2: Every render effect */}
    <Box>
      <Typography variant="h6">Every Render Effect</Typography>
      {/* ... */}
    </Box>
    
    <Divider />
    
    {/* Pattern 3: Dependency-based effect */}
    <Box>
      <Typography variant="h6">Dependency-based Effect</Typography>
      {/* ... */}
    </Box>
  </Stack>
</DemoLayout>
\\\

---

### MemoDemoWithString Component

**Current File:** \src/components/memoDemo.tsx\  
**Enhancement Strategy:** Wrap with DemoLayout, enhance child component styling

**Hook Logic:** NO CHANGES (preserve React.memo demonstration)

**UI Changes:**
- Wrap with \<DemoLayout>\
- Replace \<div>\ styles with \<Paper>\ for child components
- Use \<Stack>\ for layout
- Replace buttons with MUI \<Button>\

**Structure Pattern:**
\\\	sx
<DemoLayout 
  title="React.memo Demo"
  description="Observe console to see when memoized components re-render"
>
  <Stack spacing={3}>
    <Box>
      <Typography variant="body1">Parent Render Count: {renderCount}</Typography>
      <Button variant="contained" onClick={...}>Re-render Parent</Button>
    </Box>
    
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6">Without React.memo</Typography>
          <NormalChild name={name} />
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6">With React.memo</Typography>
          <MemoizedChild name={name} />
        </Paper>
      </Grid>
    </Grid>
  </Stack>
</DemoLayout>
\\\

---

### UseMemoDemo Component

**Current File:** \src/components/UseMemoDemo.tsx\  
**Enhancement Strategy:** Side-by-side comparison with MUI Grid

**Hook Logic:** NO CHANGES (preserve expensive computation timing)

**UI Changes:**
- Wrap with \<DemoLayout>\
- Use \<Grid>\ for 2-column comparison
- Use \<Paper>\ to visually separate "without" vs "with" useMemo
- Replace buttons with MUI \<Button>\
- Display timing results with \<Typography>\

**CRITICAL:** Ensure MUI overhead doesn't affect timing demonstration accuracy

**Structure Pattern:**
\\\	sx
<DemoLayout 
  title="useMemo Performance"
  description="Watch console for computation time differences"
>
  <Stack spacing={3}>
    <Stack direction="row" spacing={2}>
      <Button variant="contained" onClick={...}>Increase n</Button>
      <Button variant="outlined" onClick={...}>Force Re-render</Button>
    </Stack>
    
    <Typography variant="body1">n = {n}</Typography>
    
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Without useMemo</Typography>
          <Typography variant="body1">Result: {result1}</Typography>
          <Typography variant="caption" color="text.secondary">
            Check console for timing
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>With useMemo</Typography>
          <Typography variant="body1">Result: {result2}</Typography>
          <Typography variant="caption" color="text.secondary">
            Memoized - only recalculates when n changes
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </Stack>
</DemoLayout>
\\\

---

### UseCallbackDemo Component

**Current File:** \src/components/UseCallbackDemo.tsx\  
**Enhancement Strategy:** Similar to UseMemoDemo with comparison layout

**Hook Logic:** NO CHANGES (preserve function reference stability demonstration)

**UI Changes:**
- Wrap with \<DemoLayout>\
- Use \<Grid>\ for side-by-side comparison
- Use \<Paper>\ for child component containers
- Replace buttons with MUI \<Button>\

**Structure Pattern:**
\\\	sx
<DemoLayout 
  title="useCallback Optimization"
  description="Observe console to see when child components re-render"
>
  <Stack spacing={3}>
    <Box>
      <Typography variant="body1">Parent Count: {count}</Typography>
      <Button variant="contained" onClick={...}>Increment Parent</Button>
    </Box>
    
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Without useCallback</Typography>
          <NormalChild onClick={normalCallback} />
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>With useCallback</Typography>
          <MemoizedChild onClick={memoizedCallback} />
        </Paper>
      </Grid>
    </Grid>
  </Stack>
</DemoLayout>
\\\

---
