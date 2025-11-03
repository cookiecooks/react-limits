# 8. Risks & Mitigation

## 8.1 Technical Risks

**Risk 1: Material-UI Overhead Affects useMemo Timing**
- **Likelihood:** Medium
- **Impact:** High (breaks educational demonstration)
- **Mitigation:** 
  - Test useMemo demo early in implementation
  - If affected, use lighter MUI components (Box instead of Paper)
  - Consider removing MUI from useMemo demo specifically if necessary

**Risk 2: Bundle Size Exceeds Target**
- **Likelihood:** Low
- **Impact:** Medium (slower load times)
- **Mitigation:**
  - Use named imports for tree-shaking
  - Avoid @mui/icons-material in MVP
  - Monitor bundle size during implementation
  - Use Vite bundle analyzer to identify bloat

**Risk 3: Breaking Existing Hook Logic**
- **Likelihood:** Low
- **Impact:** High (loses educational value)
- **Mitigation:**
  - Wrap existing logic, don't modify it
  - Test each demo thoroughly after enhancement
  - Keep console logging unchanged
  - Incremental implementation (one demo at a time)

**Risk 4: Code Complexity Increases**
- **Likelihood:** Medium
- **Impact:** Medium (harder to understand for learners)
- **Mitigation:**
  - Limit MUI customization (use defaults)
  - Clear comments explaining MUI components
  - Maintain simple component structure
  - Code review for simplicity

---

## 8.2 Timeline Risks

**Risk 1: Longer Implementation Than Expected**
- **Likelihood:** Medium
- **Impact:** Low (no external deadline)
- **Mitigation:**
  - Break into small stories (2-4 hours each)
  - MVP first, polish later
  - Skip optional components (ComparisonGrid) if needed

---
