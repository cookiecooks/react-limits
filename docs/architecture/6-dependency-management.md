# 6. Dependency Management

## 6.1 New Dependencies

**Add to \package.json\:**

\\\json
{
  "dependencies": {
    // ... existing ...
    "@mui/material": "^6.0.0",
    "@emotion/react": "^11.11.0",
    "@emotion/styled": "^11.11.0"
  }
}
\\\

**Bundle Size Impact:**
- @mui/material: ~350 KB (with tree-shaking)
- @emotion/react: ~45 KB
- @emotion/styled: ~30 KB
- **Total Addition:** ~425 KB (uncompressed)
- **Gzipped:** ~120-150 KB

**Mitigation:**
- Named imports for tree-shaking: \import { Button } from '@mui/material';\
- No icon library (@mui/icons-material) in MVP
- Production build with Vite's minification

---

## 6.2 Import Strategy

**Recommended Pattern:**
\\\	ypescript
// Named imports for tree-shaking
import { 
  AppBar, 
  Toolbar, 
  Container, 
  Card, 
  Typography 
} from '@mui/material';

// Avoid default imports
import Button from '@mui/material/Button';  //  Avoid
\\\

**Tree-Shaking Verification:**
\\\ash
npm run build