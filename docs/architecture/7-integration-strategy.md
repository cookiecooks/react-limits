# 7. Integration Strategy

## 7.1 Implementation Sequence

**Phase 1: Foundation (Story 1)**
1. Install Material-UI dependencies
2. Create \src/theme.ts\ (optional)
3. Update \App.tsx\ with ThemeProvider and CssBaseline
4. Create \src/components/layout/AppNavBar.tsx\
5. Replace old NavBar with AppNavBar in App.tsx

**Phase 2: Shared Layout (Story 2)**
1. Create \src/components/layout/DemoLayout.tsx\
2. Create \src/pages/Home.tsx\
3. Update App.tsx routing to use new Home component

**Phase 3: Demo Enhancements (Stories 3-7)**
1. Enhance StateRefDemo.tsx (Story 3)
2. Enhance UseEffectDemo.tsx (Story 4)
3. Enhance MemoDemoWithString (Story 5)
4. Enhance UseMemoDemo.tsx (Story 6)
5. Enhance UseCallbackDemo.tsx (Story 7)

**Phase 4: Cleanup (Story 8)**
1. Remove \App.css\ (no longer needed)
2. Minimize \index.css\ (CSS reset only)
3. Remove unused imports
4. Verify all console logs intact

**Phase 5: Polish & Testing (Story 9)**
1. Test all demos for functionality
2. Verify console logging unchanged
3. Test keyboard navigation
4. Test responsive layouts
5. Lighthouse accessibility audit

---

## 7.2 Testing Strategy

**Functional Testing Checklist:**
- [ ] All 5 demos load and function correctly
- [ ] Console logging output identical to before enhancement
- [ ] useState/useRef behavior unchanged
- [ ] useEffect patterns all trigger correctly
- [ ] React.memo prevents unnecessary re-renders
- [ ] useMemo timing demonstration accurate
- [ ] useCallback function reference stability preserved
- [ ] Navigation between demos works smoothly

**Performance Testing:**
- [ ] useMemo demo shows measurable performance difference
- [ ] No new console errors or warnings
- [ ] HMR remains fast (< 100ms)
- [ ] Production bundle size < 300 KB gzipped

**Accessibility Testing:**
- [ ] Keyboard navigation works (Tab through all interactive elements)
- [ ] Focus indicators visible on all buttons/links
- [ ] Screen reader announces headings correctly
- [ ] Color contrast meets WCAG AA (4.5:1 minimum)
- [ ] Lighthouse accessibility score > 90

---
