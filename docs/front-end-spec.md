# React Hooks Educational Demo - UI/UX Specification

**Project:** react-limits  
**Version:** 1.0  
**Status:** Draft  
**Last Updated:** October 31, 2025  
**Author:** Sally (UX Expert)

---

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-10-31 | 1.0 | Initial UI/UX specification for MUI enhancement | Sally (UX Expert) |

---

## 1. Introduction

This document defines the user experience goals, information architecture, visual design specifications, and interaction patterns for the react-limits educational demo application UI enhancement. It serves as the foundation for frontend development using Material-UI, ensuring a cohesive, minimalist, and educationally-focused user interface.

**Scope:** This specification covers the Material-UI integration for all 5 demo components, navigation, and home page, maintaining existing educational functionality while providing a polished, workshop-ready presentation.

---

### 1.1 Overall UX Goals & Principles

#### Target User Personas

**1. Workshop Instructor (Primary)**
- Presents React hooks concepts to team members
- Needs clear, distraction-free visuals for projection
- Values simple code that's easy to explain
- Requires consistent layout for smooth navigation between demos
- Uses browser console alongside UI to demonstrate behavior

**2. Workshop Participant / Learner (Primary)**
- Learning React hooks for the first time or reinforcing concepts
- Needs clear visual hierarchy to focus on what matters
- Benefits from side-by-side comparisons (with/without patterns)
- Uses browser console to observe re-renders and performance
- May review demos independently after workshop

**3. Independent Learner (Secondary)**
- Self-studying React hooks outside workshop context
- Navigates demos at own pace
- May reference code and console output simultaneously
- Values clear, simple code examples

#### Usability Goals

1. **Immediate Comprehension:** Users should understand what each demo teaches within 5 seconds of viewing
2. **Zero Distraction:** UI should enhance, not compete with, educational content and console output
3. **Consistent Navigation:** Moving between demos should be effortless and predictable
4. **Code Clarity:** All code patterns should remain visible and simple enough to explain in workshops
5. **Console Integration:** UI design should encourage console usage as primary learning tool

#### Design Principles

1. **Educational Clarity First** - Every design decision serves the learning objective
2. **Minimalism Through Material-UI** - Use MUI defaults, avoid customization that adds complexity
3. **Light & Bright for Workshops** - Optimized for projector visibility and extended viewing
4. **Consistency Reduces Cognitive Load** - Identical patterns across all demos aid learning
5. **Performance is Pedagogy** - Visible performance (useMemo timing) is part of the lesson

---

## 2. Information Architecture

### 2.1 Site Map / Screen Inventory

\\\mermaid
graph TD
    A[Home / Landing] --> B[State & Ref Demo]
    A --> C[useEffect Demo]
    A --> D[React.memo Demo]
    A --> E[useMemo Demo]
    A --> F[useCallback Demo]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#fff3e0
    style D fill:#fff3e0
    style E fill:#fff3e0
    style F fill:#fff3e0
\\\

**Screen Inventory:**
- **Home (/)** - Welcome page with project overview and navigation instructions
- **State & Ref Demo (/state-ref)** - useState vs useRef comparison
- **useEffect Demo (/use-effect)** - Three useEffect lifecycle patterns
- **React.memo Demo (/memo-demo)** - Component memoization demonstration
- **useMemo Demo (/use-memo)** - Expensive computation memoization
- **useCallback Demo (/use-callback)** - Function reference stability

**Total Screens:** 6 (1 home + 5 demos)

### 2.2 Navigation Structure

**Primary Navigation:**  
Sticky horizontal navigation bar (MUI AppBar) at top of viewport, present on all screens. Contains links to home and all 5 demos. Always visible for easy switching between concepts.

**Secondary Navigation:**  
None required. Flat architecture with all screens accessible from primary nav.

**Breadcrumb Strategy:**  
Not needed. Simple flat structure with clear page titles suffices. Current page evident from content.

---

## 3. User Flows

### 3.1 Workshop Instructor Flow

**User Goal:** Present all React hooks demos in sequence during a training session

**Entry Points:** Direct URL to home page or any specific demo

**Success Criteria:** Instructor can smoothly navigate between demos while explaining concepts, with minimal UI distraction

\\\mermaid
graph TD
    A[Start: Load Application] --> B[Home Page Displayed]
    B --> C{Choose Starting Demo}
    C --> D[Click Nav Link]
    D --> E[Demo Loads]
    E --> F[Explain Concept]
    F --> G[Demonstrate in Console]
    G --> H{More Demos?}
    H -->|Yes| D
    H -->|No| I[Workshop Complete]
    
    style I fill:#c8e6c9
\\\

**Edge Cases & Error Handling:**
- Network interruption during nav  Show browser offline indicator (no custom handling needed)
- Slow load  Rely on Vite's fast HMR, no loading spinners needed
- Console not open  Instructor verbally guides participants to open DevTools

**Notes:** Flow optimized for live presentation with minimal clicks. Sticky nav ensures no scrolling needed to switch demos.

---

### 3.2 Independent Learner Flow

**User Goal:** Explore React hooks demos at own pace, experimenting with code and console

**Entry Points:** Direct link to home or specific demo from documentation/email

**Success Criteria:** Learner can navigate demos, understand concepts, and observe behavior in console

\\\mermaid
graph TD
    A[Start: Receive Demo Link] --> B[Open Link]
    B --> C{Landing on Home or Demo?}
    C -->|Home| D[Read Overview]
    C -->|Demo| E[View Current Demo]
    D --> F[Choose First Demo]
    F --> E
    E --> G[Read Demo Content]
    G --> H[Open Console]
    H --> I[Interact with Demo]
    I --> J[Observe Console Output]
    J --> K{Understand Concept?}
    K -->|No| I
    K -->|Yes| L{Try Another Demo?}
    L -->|Yes| F
    L -->|No| M[Complete]
    
    style M fill:#c8e6c9
\\\

**Edge Cases & Error Handling:**
- Console not opened  UI includes subtle hint "Open browser console to see behavior"
- Confusion about demo  Clear headings and descriptions guide understanding
- Rapid clicking  Buttons remain responsive, no debouncing needed (simple state changes)

**Notes:** Self-paced flow assumes user can open console independently. Home page should mention console usage.

---

## 4. Wireframes & Mockups

**Primary Design Files:** Inline textual descriptions (no external design tool for this minimalist project)

### 4.1 Home Page Layout

**Purpose:** Welcome users and provide clear navigation to demos

**Layout Structure:**
\\\

  [Nav Bar: Logo/Title | Links to 5 Demos]    MUI AppBar (sticky)

                                             
   
    [Container maxWidth="md"]             
                                          
      
     [Card]                            
                                       
      # React Hooks Demo                 Typography h2
                                       
      Welcome message explaining         Typography body1
      the purpose: educational tool    
      for React hooks usage and        
      limitations.                     
                                       
       Tip: Open browser console       Typography body2 (hint)
      to observe React behavior        
                                       
      Demos available:                   List of demos
       State vs Ref                   
       useEffect Lifecycle            
       React.memo                     
       useMemo Performance            
       useCallback Optimization       
                                       
      
                                          
   
                                             

\\\

**Key Elements:**
- MUI AppBar with navigation links
- MUI Container (maxWidth="md") for content containment
- Single MUI Card with CardContent
- Typography components for heading and body text
- Subtle console hint

**Interaction Notes:** Static content, no interactive elements beyond navigation links

---

### 4.2 Demo Page Layout (Pattern for all 5 demos)

**Purpose:** Display React hook demonstration with clear visual hierarchy

**Layout Structure:**
\\\

  [Nav Bar: Home | Links to All Demos]        MUI AppBar (sticky)

                                             
   
    [Container maxWidth="md"]             
                                          
      
     [Card - elevation 1]              
                                       
      # Demo Title                       Typography h4
                                       
      [Demo Description if needed]       Typography body2
                                       
         
       Interactive Demo Content       Demo-specific layout
                                       (varies per demo)
       Counters: 0                  
                                    
       [Button] [Button]              MUI Button components
                                    
         
                                       
       Helper Text / Instructions      Typography caption
      Open console to see behavior     
                                       
      
                                          
   
                                             

\\\

**Key Elements:**
- Consistent Container  Card structure
- Clear heading hierarchy
- Interactive controls (buttons, displays)
- Helper text mentioning console
- Ample spacing (MUI spacing system)

**Interaction Notes:** Buttons trigger state changes, console logging demonstrates behavior. No tooltips or complex interactions needed.

---

### 4.3 Side-by-Side Comparison Layout (useMemo, useCallback)

**Purpose:** Show "with" vs "without" optimization patterns side-by-side

**Layout Structure:**
\\\

  [Nav Bar]                                  

   
    [Container maxWidth="md"]             
       
     [Card]                             
      # Demo Title                      
                                        
      [Control Buttons]                   Shared controls
      [Increase n] [Re-render]          
                                        
                 MUI Grid (2 columns)
       [Paper]    [Paper]            
                                     
       Without    With               
       useMemo    useMemo            
                                     
       Result: X  Result: X          
                                     
               
                                        
       Tip: Check console for        
      timing differences                
       
   

\\\

**Key Elements:**
- MUI Grid for 2-column layout (responsive)
- MUI Paper components for visual separation
- Shared controls above comparison
- Clear labels for each side

**Interaction Notes:** Both sides render simultaneously, console shows performance difference

---

## 5. Component Library / Design System

### 5.1 Design System Approach

**Design System:** Material-UI v6 Default Theme (no customization)

**Rationale:** MUI provides a complete, accessible, well-documented component library. Using defaults maintains simplicity for educational code and ensures consistency without custom configuration.

**Key Benefits:**
- Professional appearance out-of-the-box
- Excellent TypeScript support
- Comprehensive accessibility features
- No learning curve for future maintainers familiar with MUI

---

### 5.2 Core Components

#### AppBar (Navigation)

**Purpose:** Sticky navigation header present on all pages

**MUI Component:** AppBar with Toolbar

**Variants:**
- Default position: sticky (stays at top when scrolling)
- Color: default (light background)
- Elevation: 1 (subtle shadow)

**Contents:**
- Left: Home link (Typography variant="h6")
- Right: Demo navigation buttons (Button component with component={Link})

**States:**
- Default: All links visible and clickable
- Active route: Optionally styled (can use router's active class)

**Usage Guidelines:**
- Consistent across all pages
- No hamburger menu needed (desktop-focused)
- Links use React Router's Link component for SPA navigation

---

#### Container (Page Wrapper)

**Purpose:** Constrain content width and provide responsive margins

**MUI Component:** Container

**Variants:**
- maxWidth: "md" (960px) - optimal for reading and code viewing

**States:** Static (no interactive states)

**Usage Guidelines:**
- Wrap all page content (below AppBar)
- Provides automatic responsive padding
- Centers content horizontally

---

#### Card (Content Container)

**Purpose:** Visually group demo content with elevation and padding

**MUI Component:** Card with CardContent

**Variants:**
- Elevation: 1 or 2 (subtle depth, not distracting)

**States:** Static (no hover or interactive states)

**Usage Guidelines:**
- One primary Card per page for main content
- CardContent provides consistent internal padding
- No CardHeader needed (Typography handles titles)

---

#### Typography (Text Display)

**Purpose:** Consistent text styling throughout application

**MUI Component:** Typography

**Variants:**
- h4 - Page/demo titles
- h6 - Section headings
- ody1 - Primary body text, demo labels
- ody2 - Helper text, instructions
- caption - Fine print, console hints

**States:** Static, with optional color prop for semantic meaning

**Usage Guidelines:**
- Always use Typography instead of raw HTML text elements
- Maintain heading hierarchy (h4  h6, skip h5)
- Use component prop to set semantic HTML while keeping visual style

---

#### Button (Interactive Controls)

**Purpose:** Trigger demo interactions (increment, toggle, etc.)

**MUI Component:** Button

**Variants:**
- contained - Primary actions (default for demo buttons)
- outlined - Secondary actions (if needed)
- 	ext - Navigation links in AppBar

**States:**
- Default
- Hover (MUI default interaction)
- Focused (keyboard navigation)
- Active/Pressed

**Usage Guidelines:**
- Use contained variant for all demo interaction buttons
- Consistent sizing: default size="medium"
- No custom colors (use MUI default primary color)
- onClick handlers for demo logic

---

#### Grid (Layout)

**Purpose:** Create side-by-side comparison layouts (useMemo, useCallback demos)

**MUI Component:** Grid (container and item)

**Variants:**
- Container with spacing={2} or spacing={3}
- Items with xs={12} sm={6} for responsive 2-column layout

**States:** Static

**Usage Guidelines:**
- Use for "with/without" comparison layouts
- Ensure responsive: stack on mobile (xs=12), side-by-side on tablet+ (sm=6)
- Consistent spacing between grid items

---

#### Paper (Visual Separation)

**Purpose:** Provide subtle visual separation in comparison demos

**MUI Component:** Paper

**Variants:**
- Elevation:   or 1 (minimal)
- Variant: outlined as alternative to elevation

**States:** Static

**Usage Guidelines:**
- Wrap each comparison section (e.g., "Without useMemo" vs "With useMemo")
- Combine with sx prop for internal padding: sx={{ p: 2 }}

---

#### Box (Layout Utility)

**Purpose:** General-purpose layout container with sx styling

**MUI Component:** Box

**Variants:** N/A (utility component)

**States:** Static

**Usage Guidelines:**
- Use for margin/padding adjustments: sx={{ mt: 2, mb: 4 }}
- Wrap App content area for consistent padding
- Avoid overuse - prefer semantic components (Container, Card) when possible

---

#### Stack (Vertical Spacing)

**Purpose:** Arrange elements vertically with consistent spacing

**MUI Component:** Stack

**Variants:**
- direction: column (default)
- spacing: {1}, {2}, {3} based on relationship

**States:** Static

**Usage Guidelines:**
- Use for vertical lists of demo elements
- Replaces manual margin styling
- Consistent spacing throughout application

---

#### ButtonGroup (Optional)

**Purpose:** Group related buttons (e.g., Increment/Decrement in useEffect demo)

**MUI Component:** ButtonGroup

**Variants:**
- variant: contained or outlined

**States:** Individual buttons have hover/focus states

**Usage Guidelines:**
- Optional enhancement for demos with multiple related actions
- Provides visual connection between related controls

---

#### Alert (Optional)

**Purpose:** Display instructional text or tips

**MUI Component:** Alert

**Variants:**
- severity: info (for instructional content)

**States:** Static (no dismiss action)

**Usage Guidelines:**
- Use for helper text about console usage
- severity="info" with icon for visual interest
- Optional - Typography with icon can suffice

---

## 6. Branding & Style Guide

### 6.1 Visual Identity

**Brand Guidelines:** N/A (internal educational tool)

**Design Philosophy:** Clean, minimal, educational-focused. No branded styling needed.

---

### 6.2 Color Palette

**Approach:** Use Material-UI default theme colors with minimal customization

| Color Type | Hex Code | Usage |
|------------|----------|-------|
| **Primary** | #1976d2 (MUI default blue) | Navigation links, contained buttons |
| **Secondary** | #9c27b0 (MUI default purple) | Not used (keeping it simple) |
| **Background** | #ffffff (white) | Page background, card background |
| **Paper** | #fafafa (light gray) | Paper component, subtle contrast |
| **Text Primary** | rgba(0,0,0,0.87) | Primary text, headings |
| **Text Secondary** | rgba(0,0,0,0.6) | Helper text, captions |
| **Divider** | rgba(0,0,0,0.12) | Borders, dividers (if used) |
| **Error** | #d32f2f (MUI default red) | Error states (minimal use) |
| **Success** | #2e7d32 (MUI default green) | Success feedback (minimal use) |

**Color Philosophy:**
- Rely on MUI defaults entirely
- No custom palette definition
- Light theme optimized for projector visibility
- Sufficient contrast for accessibility (WCAG AA minimum)

---

### 6.3 Typography

#### Font Families

- **Primary:** System font stack from MUI ("Roboto", "Helvetica", "Arial", sans-serif)
- **Secondary:** N/A (single font family)
- **Monospace:** Default browser monospace (for code snippets if displayed in UI - though unlikely)

**Rationale:** System fonts load instantly, look professional, and have excellent readability. No custom font imports needed.

---

#### Type Scale

**MUI Default Type Scale (using Typography component)**

| Element | Variant | Size (rem) | Weight | Line Height | Usage |
|---------|---------|-----------|--------|-------------|-------|
| **Demo Title** | h4 | 2.125 (34px) | 400 | 1.235 | Page/demo titles |
| **Section Heading** | h6 | 1.25 (20px) | 500 | 1.6 | Subsection titles (rare) |
| **Body Text** | body1 | 1 (16px) | 400 | 1.5 | Primary text, labels, descriptions |
| **Helper Text** | body2 | 0.875 (14px) | 400 | 1.43 | Instructions, tips |
| **Fine Print** | caption | 0.75 (12px) | 400 | 1.66 | Console hints |

**Typography Guidelines:**
- Always use MUI Typography component
- Maintain semantic HTML with component prop
- Consistent visual hierarchy across all demos
- No custom font sizes beyond MUI variants

---

### 6.4 Iconography

**Icon Library:** Material Icons (included with @mui/icons-material, if needed)

**Usage Guidelines:**
- Icons NOT required for MVP (keeping it minimal)
- If added later: use sparingly for visual enhancement
- Suggested icons for future: InfoOutlined for tips, NavigateNext for navigation

**Current Scope:** No icons in initial implementation

---

### 6.5 Spacing & Layout

**Grid System:** MUI's 12-column responsive grid

**Spacing Scale:** MUI's 8px-based spacing system

| Spacing Value | Pixels | Usage |
|---------------|--------|-------|
| spacing(1) | 8px | Tight spacing within components |
| spacing(2) | 16px | Standard spacing between related elements |
| spacing(3) | 24px | Spacing between sections |
| spacing(4) | 32px | Large spacing, separation between major areas |

**Layout Guidelines:**
- Use sx prop for margin/padding: sx={{ mt: 2, mb: 4, p: 3 }}
- Container provides automatic responsive padding
- Card  CardContent provides internal padding automatically
- Consistent spacing = reduced cognitive load

---

## 7. Accessibility Requirements

### 7.1 Compliance Target

**Standard:** WCAG 2.1 Level AA (baseline)

**Rationale:** MUI components provide AA compliance by default. Educational tool for internal team means AAA compliance not critical, but AA ensures usability for team members with disabilities.

---

### 7.2 Key Requirements

**Visual:**
- **Color Contrast Ratios:** 4.5:1 minimum for normal text, 3:1 for large text (MUI default meets this)
- **Focus Indicators:** Visible focus rings on all interactive elements (MUI default)
- **Text Sizing:** Minimum 16px (1rem) for body text, scalable with browser zoom

**Interaction:**
- **Keyboard Navigation:** 
  - All navigation links accessible via Tab key
  - Buttons activate with Enter/Space keys
  - Focus order follows logical reading order (top nav  content)
  - No keyboard traps
- **Screen Reader Support:**
  - Semantic HTML via Typography component prop
  - MUI components have ARIA attributes built-in
  - Alt text not needed (no decorative images)
- **Touch Targets:** Minimum 44x44px for interactive elements (MUI Button default meets this)

**Content:**
- **Alternative Text:** N/A (no images in MVP)
- **Heading Structure:** Proper hierarchy (h1 from AppBar title, h4 for demo titles, h6 for subsections)
- **Form Labels:** N/A (no forms in demo application)

---

### 7.3 Testing Strategy

**Manual Testing:**
1. **Keyboard Navigation Test:**
   - Tab through all interactive elements
   - Verify logical focus order
   - Ensure focus indicators visible
   - Test Enter/Space activation

2. **Screen Reader Test:**
   - Test with NVDA (Windows) or VoiceOver (Mac)
   - Verify headings announce correctly
   - Confirm button labels are descriptive

3. **Color Contrast Test:**
   - Use browser DevTools color contrast checker
   - Verify all text meets 4.5:1 minimum

**Automated Testing:**
- Browser accessibility audit (Chrome DevTools Lighthouse)
- Target: 90+ accessibility score

**Acceptance Criteria:**
- Zero critical accessibility errors in Lighthouse
- All interactive elements keyboard accessible
- Logical focus order maintained

---

## 8. Responsiveness Strategy

### 8.1 Breakpoints

**MUI Default Breakpoints (used with Grid system)**

| Breakpoint | Min Width | Max Width | Target Devices | Priority |
|------------|-----------|-----------|----------------|----------|
| **xs** | 0px | 599px | Phones (portrait) | Low - workshop use rare |
| **sm** | 600px | 959px | Tablets, phones (landscape) | Medium - personal review |
| **md** | 960px | 1279px | Laptops, small desktops | **HIGH** - primary workshop screens |
| **lg** | 1280px | 1919px | Desktops | **HIGH** - primary workshop screens |
| **xl** | 1920px+ | - | Large displays | Medium - some projectors |

**Primary Focus:** 1280px+ (md and lg breakpoints) - typical workshop laptop/projector resolution

---

### 8.2 Adaptation Patterns

**Layout Changes:**
- **Desktop (md+):** Container maxWidth="md" (960px) centers content with comfortable margins
- **Tablet (sm):** Container provides responsive padding, content remains readable
- **Mobile (xs):** Single-column layouts, stacked elements (automatic with Container)

**Navigation Changes:**
- **Desktop:** All navigation links visible in AppBar
- **Tablet/Mobile:** Same - no hamburger menu needed (only 6 links, acceptable on small screens)

**Content Priority:**
- **All breakpoints:** Full content visible (no hidden elements)
- **Side-by-side comparisons:** 
  - Desktop/Tablet (sm+): 2 columns with Grid
  - Mobile (xs): Stack vertically (Grid xs={12})

**Interaction Changes:**
- **Touch devices:** MUI Button touch targets are 44x44px minimum (accessible by default)
- **Desktop:** Hover states visible
- **All devices:** Tap/click interactions identical

---

## 9. Animation & Micro-interactions

### 9.1 Motion Principles

**Approach:** Minimal, relying on MUI default transitions

**Principles:**
1. **Subtle, not distracting** - Motion should enhance, not compete with educational content
2. **Performance-safe** - No animations that could interfere with useMemo timing demo
3. **Accessible** - Respect prefers-reduced-motion media query (MUI handles this)

---

### 9.2 Key Animations

**MUI Default Transitions (no custom animation needed):**

- **Button Hover:** Color shift (100ms, ease-in-out) - MUI default
- **Button Press:** Ripple effect (300ms) - MUI default
- **Focus Indicators:** Instant appearance - MUI default
- **Route Transitions:** None (instant navigation, avoids confusion)

**Explicit Non-Animations:**
- **No page transitions** - Instant navigation between demos
- **No counter animations** - Immediate value updates (educational clarity)
- **No loading spinners** - Vite is fast enough, demos load instantly

---

## 10. Performance Considerations

### 10.1 Performance Goals

- **Initial Page Load:** Under 1 second on 3G connection (likely much faster on internal network)
- **Interaction Response:** Immediate (< 50ms for state updates)
- **useMemo Demo Timing Accuracy:** Within 5% of current baseline (critical for educational demonstration)

---

### 10.2 Design Strategies

**Bundle Size Optimization:**
- Use named imports from @mui/material for tree-shaking
- Avoid importing unused MUI components
- No custom icons unless necessary (removes @mui/icons-material dependency)

**Render Performance:**
- Minimize MUI component nesting
- Use simple Card structures (no unnecessary Paper/Box wrappers)
- Avoid inline function creation in render (where it matters for demos)

**Educational Performance:**
- useMemo demo must show measurable performance difference
- Console logging must not be impacted by MUI overhead
- Re-render detection (React.memo, useCallback demos) must remain accurate

---

## 11. Next Steps

### 11.1 Immediate Actions

1. **Review & Approval:** Share this spec with project stakeholders for feedback
2. **Architecture Phase:** Hand off to Architect agent for detailed frontend architecture planning
3. **Component Inventory:** Architect will map MUI components to each demo
4. **Implementation Planning:** Define implementation sequence (foundation  demos)

---

### 11.2 Design Handoff Checklist

- [x] All user flows documented (instructor flow, learner flow)
- [x] Component inventory complete (8 core MUI components identified)
- [x] Accessibility requirements defined (WCAG AA, keyboard nav, screen reader)
- [x] Responsive strategy clear (md+ primary focus, sm fallback)
- [x] Brand guidelines incorporated (MUI default theme, no customization)
- [x] Performance goals established (bundle size, timing accuracy)
- [x] Layout patterns defined (Container  Card structure)
- [x] Typography scale documented (h4, body1, body2, caption)

**Status:**  Ready for Frontend Architecture Phase

---

## 12. Design Decisions & Rationale

### Why Material-UI Default Theme?
- **Educational Simplicity:** No custom theme configuration means simpler code for learners
- **Professional Appearance:** MUI defaults are polished and workshop-ready
- **Zero Design Debt:** No custom colors/fonts to maintain
- **Accessibility Built-in:** WCAG AA compliance without extra work

### Why Container maxWidth="md"?
- **Optimal Reading Width:** 960px is ideal for code and explanations
- **Code Visibility:** Wide enough for code examples, narrow enough to avoid excessive line length
- **Workshop Projection:** Comfortable margins on typical projector resolutions (1280x720, 1920x1080)

### Why Light Theme Only?
- **Projector Visibility:** Light backgrounds project better in workshops
- **Simplicity:** No theme toggle reduces complexity
- **Consistency:** Predictable appearance in all workshop settings

### Why No Custom Animations?
- **Educational Focus:** Motion would distract from React concepts
- **Performance Preservation:** Ensures useMemo demo timing remains accurate
- **Reduced Complexity:** Less code to maintain and explain

### Why Sticky Navigation?
- **Workshop Flow:** Instructor can switch demos without scrolling
- **Orientation:** Users always know where they are and what's available
- **Desktop Optimization:** Screen space allows permanent nav bar

---

**END OF SPECIFICATION**
