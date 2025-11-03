# 13. Architecture Decisions Log

## ADR-001: Use Material-UI Default Theme
**Decision:** Use MUI default theme without customization  
**Rationale:** Simplicity, professional appearance, no design overhead  
**Alternatives Considered:** Custom theme, Tailwind CSS, Styled Components  
**Status:** Approved

## ADR-002: sx Prop for Styling
**Decision:** Use MUI \sx\ prop for all component-level styling  
**Rationale:** Type-safe, scoped, access to theme, minimal CSS  
**Alternatives Considered:** CSS Modules, Emotion CSS, Inline styles  
**Status:** Approved

## ADR-003: Shared Layout Components
**Decision:** Create DemoLayout, AppNavBar as reusable components  
**Rationale:** Consistency, DRY principle, maintainability  
**Alternatives Considered:** Copy-paste layout, HOC pattern, Render props  
**Status:** Approved

## ADR-004: Extract Home to Separate File
**Decision:** Move Home component from App.tsx to pages/Home.tsx  
**Rationale:** Consistency (all routes as separate files), scalability  
**Alternatives Considered:** Keep inline, use pages folder for all demos  
**Status:** Approved

## ADR-005: No Icon Library in MVP
**Decision:** Omit @mui/icons-material to reduce bundle size  
**Rationale:** Icons not essential for MVP, can add later  
**Alternatives Considered:** Include Material Icons library, use Unicode symbols  
**Status:** Approved

## ADR-006: Preserve All Hook Logic
**Decision:** Zero changes to React hooks usage and console logging  
**Rationale:** Educational integrity is paramount  
**Alternatives Considered:** Refactor hooks for "better" patterns (rejected)  
**Status:** Approved

---
