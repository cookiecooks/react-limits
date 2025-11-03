# 2. System Architecture

## 2.1 High-Level Architecture

\\\mermaid
graph TB
    subgraph "Browser"
        A[index.html]
        B[main.tsx Entry]
    end
    
    subgraph "Application Layer"
        C[App.tsx Root]
        D[React Router]
        E[MUI ThemeProvider]
    end
    
    subgraph "Layout Layer - NEW"
        F[AppBarLayout]
        G[PageLayout]
        H[DemoCard]
    end
    
    subgraph "Demo Components - Enhanced"
        I[Home]
        J[StateRefDemo]
        K[UseEffectDemo]
        L[MemoDemoWithString]
        M[UseMemoDemo]
        N[UseCallbackDemo]
    end
    
    subgraph "MUI Component Library"
        O[AppBar]
        P[Container]
        Q[Card]
        R[Typography]
        S[Button]
        T[Grid/Paper]
    end
    
    A --> B
    B --> C
    C --> D
    C --> E
    E --> F
    F --> G
    D --> I
    D --> J
    D --> K
    D --> L
    D --> M
    D --> N
    G --> H
    H --> J
    H --> K
    H --> L
    H --> M
    H --> N
    F --> O
    G --> P
    H --> Q
    H --> R
    H --> S
    H --> T
\\\

**Key Components:**
- **Entry Layer:** Minimal changes (add MUI imports)
- **Application Layer:** Add ThemeProvider, enhance routing
- **Layout Layer:** NEW - Shared MUI layout components
- **Demo Layer:** Enhanced with MUI styling, logic unchanged
- **MUI Library:** Tree-shaken imports for optimal bundle size

---

## 2.2 Component Architecture

\\\mermaid
graph TD
    A[App.tsx] --> B[ThemeProvider]
    B --> C[CssBaseline]
    C --> D[BrowserRouter]
    D --> E[AppNavBar - NEW]
    D --> F[Routes]
    
    F --> G[Home - Enhanced]
    F --> H[StateRefDemo - Enhanced]
    F --> I[UseEffectDemo - Enhanced]
    F --> J[MemoDemoWithString - Enhanced]
    F --> K[UseMemoDemo - Enhanced]
    F --> L[UseCallbackDemo - Enhanced]
    
    E --> E1[AppBar]
    E --> E2[Toolbar]
    E --> E3[Button Links]
    
    G --> G1[Container]
    G1 --> G2[Card]
    G2 --> G3[Typography]
    
    H --> H1[DemoLayout]
    I --> I1[DemoLayout]
    J --> J1[DemoLayout]
    K --> K1[DemoLayout]
    L --> L1[DemoLayout]
    
    H1 --> H2[Container > Card > Demo Content]
    
    style E fill:#e3f2fd
    style H1 fill:#fff3e0
    style G1 fill:#f3e5f5
\\\

---
