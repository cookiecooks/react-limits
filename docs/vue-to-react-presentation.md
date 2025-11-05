# Vue 2 to React: A Developer's Transition Guide

> **Workshop Presentation for Vue 2 Developers**  
> Understanding React's Core Patterns and Hooks

---

## Slide 1: Welcome - Vue 2 → React

### Bridging the Gap 🌉

```mermaid
graph LR
    A[Vue 2 Developer] -->|Learn| B[React Patterns]
    B -->|Apply| C[Modern React Apps]
    style A fill:#42b883
    style C fill:#61dafb
```

**Key Message:**

- Familiar concepts, different syntax
- Today's Focus: Core React patterns through hands-on demos
- You already know MVC, components, and reactivity - just new tools!

---

## Slide 2: Framework Philosophy Comparison

### Side-by-Side Overview

| Aspect              | Vue 2 🟢                              | React ⚛️                                |
| ------------------- | ------------------------------------- | --------------------------------------- |
| **Syntax**          | Template-based (HTML-like)            | JSX (JavaScript + XML)                  |
| **Component API**   | Options API (data, methods, computed) | Hooks API (useState, useEffect, etc.)   |
| **Data Binding**    | Two-way binding (v-model)             | One-way data flow                       |
| **Reactivity**      | Implicit (auto-tracked)               | Explicit (manual state management)      |
| **Component Files** | Single File Components (.vue)         | JavaScript/TypeScript files (.jsx/.tsx) |
| **Learning Curve**  | Gentler, more magic ✨                | Steeper, more explicit 🔧               |

### Mental Model Comparison

```mermaid
graph TD
    subgraph Vue2["Vue 2 Philosophy"]
        V1[Write Template] --> V2[Framework Tracks Changes]
        V2 --> V3[Auto-Updates DOM]
    end

    subgraph React["React Philosophy"]
        R1[Describe UI State] --> R2[You Tell React What Changed]
        R2 --> R3[React Updates DOM]
    end
```

**Key Insight:** Vue is more "automatic," React gives you more "control"

---

## Slide 3: State Management - The React Way

### Syntax Comparison

#### Vue 2 Way:

```javascript
export default {
  data() {
    return {
      count: 0,
      user: { name: "John" },
    };
  },
  methods: {
    increment() {
      this.count++; // Direct mutation works!
    },
    updateName(name) {
      this.user.name = name; // Also works!
    },
  },
};
```

#### React Way:

```javascript
function MyComponent() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "John" });

  const increment = () => {
    setCount(count + 1); // Must use setter
  };

  const updateName = (name) => {
    setUser({ ...user, name }); // Must create new object
  };
}
```

### State Update Flow Diagram

```mermaid
sequenceDiagram
    participant C as Component
    participant S as State
    participant R as React
    participant D as DOM

    C->>S: Call setCount(newValue)
    S->>R: Schedule Re-render
    R->>C: Execute Component Function
    C->>R: Return New JSX
    R->>D: Update DOM (if needed)
```

### Critical Rules 🚨

| Rule                | Vue 2                | React                     |
| ------------------- | -------------------- | ------------------------- |
| **Direct Mutation** | ✅ Allowed           | ❌ Never!                 |
| **Updates**         | Synchronous (mostly) | ⏱️ Asynchronous (batched) |
| **Immutability**    | Optional             | **Required**              |
| **Setter Usage**    | Not needed           | **Always use setter**     |

---

## Slide 4: Lifecycle Comparison

### Lifecycle Hooks Mapping

```mermaid
graph TB
    subgraph Vue2["Vue 2 Lifecycle"]
        V1[beforeCreate] --> V2[created]
        V2 --> V3[mounted]
        V3 --> V4[updated]
        V4 --> V5[destroyed]
    end

    subgraph React["React useEffect Patterns"]
        R1["useState init"]
        R2["useEffect(() => {}, [])"]
        R3["useEffect(() => {})"]
        R4["useEffect cleanup"]
    end

    V2 -.->|maps to| R1
    V3 -.->|maps to| R2
    V4 -.->|maps to| R3
    V5 -.->|maps to| R4
```

### Detailed Mapping Table

| Vue 2 Hook      | Purpose               | React Equivalent          | Code Example                                      |
| --------------- | --------------------- | ------------------------- | ------------------------------------------------- |
| `created`       | Init data             | `useState` init           | `const [data, setData] = useState(initialValue)`  |
| `mounted`       | DOM ready, fetch data | `useEffect(() => {}, [])` | `useEffect(() => { fetchData() }, [])`            |
| `updated`       | After any update      | `useEffect(() => {})`     | `useEffect(() => { console.log('updated') })`     |
| `watch`         | Watch specific data   | `useEffect` with deps     | `useEffect(() => { ... }, [watchedValue])`        |
| `beforeDestroy` | Cleanup               | `useEffect` return        | `useEffect(() => { return () => cleanup() }, [])` |

### Real-World Example

#### Vue 2:

```javascript
export default {
  data() {
    return { user: null };
  },
  mounted() {
    this.fetchUser();
  },
  beforeDestroy() {
    this.cancelRequests();
  },
  watch: {
    userId(newId) {
      this.fetchUser(newId);
    },
  },
};
```

#### React:

```javascript
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchUser(userId, controller.signal).then(setUser);

    return () => controller.abort(); // Cleanup
  }, [userId]); // Re-run when userId changes
}
```

---

## Slide 5: useRef - The Unsung Hero

### What is useRef?

```mermaid
graph LR
    A[useRef] -->|Use Case 1| B[DOM References]
    A -->|Use Case 2| C[Persist Values Without Re-render]
    A -->|Use Case 3| D[Store Previous Values]
    A -->|Use Case 4| E[Timers & Intervals]

    style A fill:#61dafb
```

### Comparison: useState vs useRef

| Feature                | useState     | useRef                   |
| ---------------------- | ------------ | ------------------------ |
| **Triggers Re-render** | ✅ Yes       | ❌ No                    |
| **Value Persists**     | ✅ Yes       | ✅ Yes                   |
| **Access Pattern**     | `value`      | `.current`               |
| **Update Method**      | `setValue()` | `ref.current = newValue` |
| **Use For**            | UI data      | Non-UI data, DOM refs    |

### Visual Behavior Difference

```mermaid
sequenceDiagram
    participant U as User
    participant C as Component
    participant S as useState
    participant R as useRef

    U->>C: Click "Update State"
    C->>S: setCount(count + 1)
    S->>C: Trigger Re-render ✅
    Note over C: Component re-executes

    U->>C: Click "Update Ref"
    C->>R: ref.current += 1
    R->>C: No Re-render ❌
    Note over C: Component NOT re-executed
```

### Code Comparison

#### Vue 2 Equivalent:

```javascript
export default {
  data() {
    return { count: 0 }; // Like useState
  },
  // No direct equivalent to useRef for values
  // (refs in Vue are for DOM only)
  mounted() {
    this.internalCounter = 0; // Instance property (closest equivalent)
  },
};
```

#### React:

```javascript
function Demo() {
  const [count, setCount] = useState(0); // UI data
  const internalCounter = useRef(0); // Non-UI data

  return (
    <>
      <p>Count: {count}</p>
      <p>Ref: {internalCounter.current}</p>
      <button onClick={() => setCount(count + 1)}>State++ (re-renders)</button>
      <button onClick={() => internalCounter.current++}>Ref++ (no re-render)</button>
    </>
  );
}
```

---

## Slide 6: Performance Optimization

### The Optimization Toolkit

```mermaid
graph TD
    A[Performance Issues?] -->|Expensive Calculation| B[useMemo]
    A -->|Function Props| C[useCallback]
    A -->|Unnecessary Child Renders| D[React.memo]

    B --> E[Cache Result]
    C --> F[Stable Function Reference]
    D --> G[Prevent Re-render]

    style A fill:#ff6b6b
    style E fill:#51cf66
    style F fill:#51cf66
    style G fill:#51cf66
```

### Framework Comparison

| Optimization Need               | Vue 2                        | React                  |
| ------------------------------- | ---------------------------- | ---------------------- |
| **Cache Computed Values**       | `computed` (automatic)       | `useMemo` (manual)     |
| **Stable Functions**            | Methods (auto-stable)        | `useCallback` (manual) |
| **Prevent Component Re-render** | Props comparison (automatic) | `React.memo` (manual)  |
| **Cache Component Instance**    | `<keep-alive>`               | Custom caching         |

### Default Behavior Comparison

```mermaid
graph TB
    subgraph Vue2["Vue 2: Smart by Default"]
        V1[Parent Updates] --> V2{Child Props Changed?}
        V2 -->|Yes| V3[Re-render Child]
        V2 -->|No| V4[Skip Child]
    end

    subgraph React["React: Explicit Optimization"]
        R1[Parent Updates] --> R2[Always Re-render Children]
        R2 --> R3[Unless wrapped in memo]
    end
```

### Code Examples

#### Vue 2 - Automatic:

```javascript
export default {
  computed: {
    expensiveValue() {
      return this.data.map(/* heavy calculation */);
      // Auto-cached, only recalculates when 'data' changes
    },
  },
};
```

#### React - Manual:

```javascript
function MyComponent({ data }) {
  const expensiveValue = useMemo(() => {
    return data.map(/* heavy calculation */);
  }, [data]); // Must specify dependency

  const handleClick = useCallback(() => {
    console.log(data);
  }, [data]); // Stabilize function reference

  return <ChildComponent onClick={handleClick} />;
}

export default React.memo(MyComponent); // Prevent unnecessary re-renders
```

---

## Slide 7: Component Re-rendering Rules

### Re-render Triggers

```mermaid
graph TD
    A[Component Re-renders When] -->|1| B[Parent Re-renders]
    A -->|2| C[Own State Changes]
    A -->|3| D[Props Change]
    A -->|4| E[Context Changes]

    B --> F[ALL children re-render too]

    style A fill:#ffd43b
    style F fill:#ff6b6b
```

### Vue 2 vs React Re-render Behavior

#### Vue 2: Fine-Grained Reactivity

```mermaid
graph LR
    A[Parent Component] --> B[Child 1]
    A --> C[Child 2]
    A --> D[Child 3]

    B --> E[Grandchild 1]
    B --> F[Grandchild 2]

    style B fill:#ff6b6b
    style E fill:#ff6b6b

    Note[Only components using changed data re-render]
```

#### React: Top-Down Re-rendering

```mermaid
graph LR
    A[Parent Component] --> B[Child 1]
    A --> C[Child 2]
    A --> D[Child 3]

    B --> E[Grandchild 1]
    B --> F[Grandchild 2]

    style A fill:#ff6b6b
    style B fill:#ff6b6b
    style C fill:#ff6b6b
    style D fill:#ff6b6b
    style E fill:#ff6b6b
    style F fill:#ff6b6b

    Note[ALL descendants re-render by default]
```

### Performance Impact Table

| Scenario              | Vue 2               | React (No Optimization) | React (With memo)   |
| --------------------- | ------------------- | ----------------------- | ------------------- |
| Parent updates 1 prop | Only affected child | All children            | Only affected child |
| Deep component tree   | Fast (selective)    | Slow (everything)       | Fast (selective)    |
| Default performance   | ⚡ Fast             | 🐌 Can be slow          | ⚡ Fast             |
| Developer effort      | Low (automatic)     | Low (but slow)          | High (manual)       |

### The React Optimization Pattern

```javascript
// ❌ Without optimization - child re-renders on EVERY parent update
function Parent() {
  const [count, setCount] = useState(0);
  const [unrelatedState, setUnrelatedState] = useState("");

  return <Child data={count} />; // Re-renders even when unrelatedState changes
}

// ✅ With optimization - child only re-renders when props actually change
const Child = React.memo(({ data }) => {
  return <div>{data}</div>;
});
```

---

## Slide 8: Common Pitfalls for Vue Devs

### The Top 5 Mistakes

```mermaid
graph TD
    A[Common Mistakes] --> B["1. Mutating State Directly"]
    A --> C["2. Missing Dependencies"]
    A --> D["3. Creating Functions in Render"]
    A --> E["4. Forgetting Cleanup"]
    A --> F["5. Over-optimizing"]

    style B fill:#ff6b6b
    style C fill:#ff6b6b
    style D fill:#ff6b6b
    style E fill:#ff6b6b
    style F fill:#ffd43b
```

### Pitfall #1: Mutating State

| ❌ Wrong (Vue 2 habits)    | ✅ Correct (React way)                                |
| -------------------------- | ----------------------------------------------------- |
| `state.count++`            | `setState({ ...state, count: state.count + 1 })`      |
| `state.items.push(item)`   | `setState({ items: [...state.items, item] })`         |
| `state.user.name = 'John'` | `setState({ user: { ...state.user, name: 'John' } })` |

### Pitfall #2: Stale Closures (Missing Dependencies)

```javascript
// ❌ WRONG - Missing dependency
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count); // Always logs 0! Stale closure
    }, 1000);

    return () => clearInterval(timer);
  }, []); // Empty deps - effect only runs once
}

// ✅ CORRECT - Include dependency
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count); // Logs current count
    }, 1000);

    return () => clearInterval(timer);
  }, [count]); // Re-run effect when count changes
}
```

### Pitfall #3: Creating Functions in Render

```javascript
// ❌ WRONG - New function every render
function Parent() {
  return <Child onClick={() => console.log("clicked")} />;
  // Child re-renders even with React.memo!
}

// ✅ CORRECT - Stable function reference
function Parent() {
  const handleClick = useCallback(() => {
    console.log("clicked");
  }, []);

  return <Child onClick={handleClick} />;
}
```

### Pitfall Severity Chart

```mermaid
graph LR
    A[Mutating State] -->|Severity| B[🔥 Critical - Breaks React]
    C[Missing Dependencies] -->|Severity| D[🔥 Critical - Bugs & Memory Leaks]
    E[Functions in Render] -->|Severity| F[⚠️ Medium - Performance Issues]
    G[Forgetting Cleanup] -->|Severity| H[🔥 Critical - Memory Leaks]
    I[Over-optimizing] -->|Severity| J[⚠️ Low - Wasted Time]
```

---

## Slide 9: Today's Workshop Demos

### Demo Component Overview

```mermaid
graph TD
    A[Workshop Components] --> B[StateRefBasicDemo]
    A --> C[UseEffectDemo]
    A --> D[MemoDemo]
    A --> E[UseMemoDemo]
    A --> F[UseCallbackDemo]

    B --> B1[When to use useState]
    B --> B2[When to use useRef]

    C --> C1[Component Lifecycle]
    C --> C2[Cleanup Functions]
    C --> C3[Dependency Arrays]

    D --> D1[Prevent Re-renders]
    D --> D2[Props Comparison]

    E --> E1[Cache Expensive Calculations]
    E --> E2[Referential Equality]

    F --> F1[Stable Function References]
    F --> F2[Child Component Optimization]
```

### Learning Path

| Demo               | Vue 2 Concept           | React Hook             | Key Learning           |
| ------------------ | ----------------------- | ---------------------- | ---------------------- |
| **1. StateRef**    | `data` vs instance vars | `useState` vs `useRef` | Re-render control      |
| **2. UseEffect**   | Lifecycle hooks         | `useEffect`            | Side effects & cleanup |
| **3. Memo**        | Auto-optimization       | `React.memo`           | Manual optimization    |
| **4. UseMemo**     | `computed`              | `useMemo`              | Value memoization      |
| **5. UseCallback** | Stable methods          | `useCallback`          | Function memoization   |

### Hands-On Exercise Flow

```mermaid
graph LR
    A[Read Demo Code] --> B[Run in Browser]
    B --> C[Open DevTools Console]
    C --> D[Interact with UI]
    D --> E[Observe Behavior]
    E --> F[Understand Pattern]
    F --> G[Try Modifications]
```

---

## Slide 10: Mental Model Shift

### The Fundamental Difference

```mermaid
graph TB
    subgraph Vue2["Vue 2 Mental Model"]
        V1["I declare reactive data"] --> V2["Framework watches it"]
        V2 --> V3["Framework updates DOM"]
        V3 --> V4["✨ Magic happens automatically"]
    end

    subgraph React["React Mental Model"]
        R1["I declare state"] --> R2["I tell React when it changes"]
        R2 --> R3["React re-runs my function"]
        R3 --> R4["React diffs and updates DOM"]
        R4 --> R5["🔧 I control the process"]
    end
```

### Declarative UI Philosophy

Both Vue and React are declarative, but with different approaches:

| Aspect             | Vue 2                         | React                        |
| ------------------ | ----------------------------- | ---------------------------- |
| **What you write** | Template describes UI         | Function returns UI          |
| **How it updates** | Framework tracks dependencies | You trigger state updates    |
| **Control level**  | Higher abstraction            | Lower abstraction            |
| **Debugging**      | "Why did this update?"        | "What triggers this render?" |

### Template vs JSX

#### Vue 2 Template:

```vue
<template>
  <div>
    <p v-if="isLoggedIn">Welcome, {{ userName }}!</p>
    <button @click="increment">Count: {{ count }}</button>
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>
```

#### React JSX:

```jsx
function MyComponent() {
  return (
    <div>
      {isLoggedIn && <p>Welcome, {userName}!</p>}
      <button onClick={increment}>Count: {count}</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Key Mindset Shifts

```mermaid
mindmap
  root((React Mindset))
    Explicit > Implicit
      Declare dependencies
      Manual optimization
      Controlled updates
    Functions > Objects
      Hooks over Options API
      Composition over inheritance
      Closures are your friend
    Immutability
      Never mutate
      Always create new
      Spread operators everywhere
    One-way Flow
      Props down
      Events up
      No two-way binding
```

---

## Slide 11: Key Takeaways

### The Essential Rules 📋

```mermaid
graph TD
    A[React Essentials] --> B[JSX is JavaScript]
    A --> C[State is Immutable]
    A --> D[Effects Need Cleanup]
    A --> E[Optimize Deliberately]
    A --> F[TypeScript is Your Friend]

    B --> B1[Full language power]
    C --> C1[Use spread operators]
    D --> D1[Return cleanup function]
    E --> E1[Profile first, optimize second]
    F --> F1[Catch errors at compile time]

    style A fill:#61dafb
    style B fill:#51cf66
    style C fill:#51cf66
    style D fill:#51cf66
    style E fill:#51cf66
    style F fill:#51cf66
```

### Quick Reference Card

| Concept          | Remember This                   | Why It Matters                               |
| ---------------- | ------------------------------- | -------------------------------------------- |
| **JSX**          | It's just JavaScript            | You can use map, filter, conditions directly |
| **State**        | Never mutate, always create new | React uses reference equality checks         |
| **Effects**      | Always clean up subscriptions   | Prevents memory leaks                        |
| **Optimization** | Don't guess, measure            | Premature optimization wastes time           |
| **TypeScript**   | Use it from day 1               | Catches bugs before runtime                  |
| **Re-renders**   | Not automatic like Vue          | Need manual optimization                     |

### Performance Checklist ✅

```mermaid
graph LR
    A{Performance Issue?} -->|Yes| B[Profile with React DevTools]
    B --> C{Unnecessary Re-renders?}
    C -->|Yes| D[Add React.memo]
    C -->|No| E{Expensive Calculation?}
    E -->|Yes| F[Add useMemo]
    E -->|No| G{Function Props?}
    G -->|Yes| H[Add useCallback]
    G -->|No| I[Look elsewhere]

    style A fill:#ffd43b
    style D fill:#51cf66
    style F fill:#51cf66
    style H fill:#51cf66
```

### Debugging Tips

| Problem                | Vue 2 Solution       | React Solution               |
| ---------------------- | -------------------- | ---------------------------- |
| Component not updating | Check data mutation  | Check state setter usage     |
| Stale data             | Check watchers       | Check useEffect dependencies |
| Memory leak            | Check beforeDestroy  | Check useEffect cleanup      |
| Performance issues     | Usually auto-handled | Check unnecessary re-renders |

---

## Slide 12: Resources & Next Steps

### Learning Resources 📚

```mermaid
graph TD
    A[Learning Path] --> B[Official Docs]
    A --> C[Practice Projects]
    A --> D[Community]

    B --> B1[react.dev - Best starting point]
    B --> B2[React TypeScript Cheatsheet]

    C --> C1[Build a TODO app]
    C --> C2[Clone a Vue project in React]
    C --> C3[Contribute to open source]

    D --> D1[React subreddit]
    D --> D2[Discord communities]
    D --> D3[Stack Overflow]
```

### Essential Links

| Resource               | URL                                                                                        | What For                                  |
| ---------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------- |
| **Official Docs**      | [react.dev](https://react.dev)                                                             | Learn React from scratch                  |
| **TypeScript + React** | [react-typescript-cheatsheet.netlify.app](https://react-typescript-cheatsheet.netlify.app) | Type-safe React                           |
| **React DevTools**     | Browser Extension                                                                          | Debug performance                         |
| **Vite**               | [vitejs.dev](https://vitejs.dev)                                                           | Fast development setup                    |
| **Material-UI**        | [mui.com](https://mui.com)                                                                 | Component library (used in this workshop) |

### Practice Projects

```mermaid
graph LR
    A[Beginner] --> B[Intermediate] --> C[Advanced]

    A --> A1[Todo List]
    A --> A2[Counter App]
    A --> A3[Weather App]

    B --> B1[Shopping Cart]
    B --> B2[Blog with Routing]
    B --> B3[Chat Application]

    C --> C1[Real-time Dashboard]
    C --> C2[State Management at Scale]
    C --> C3[Performance-Critical App]
```

### Your Action Plan 🎯

1. **Today**: Complete all workshop demos
2. **This Week**: Build a small React app (convert a Vue project)
3. **This Month**: Read the official React docs cover-to-cover
4. **Ongoing**: Join React communities, ask questions, help others

### Remember! 💪

```mermaid
pie title Your Knowledge
    "Already Know (from Vue)" : 70
    "New React-Specific" : 30
```

**You're 70% there!** The concepts are the same:

- ✅ Components
- ✅ Props
- ✅ State
- ✅ Lifecycle
- ✅ Events
- ✅ Conditional rendering
- ✅ Lists

**Only learning:** Different syntax and explicit patterns!

---

## Appendix: Cheat Sheet

### Vue 2 → React Quick Reference

```mermaid
graph LR
    A[Vue 2 Syntax] --> B[React Equivalent]

    A1["data()"] --> B1["useState()"]
    A2["computed"] --> B2["useMemo()"]
    A3["watch"] --> B3["useEffect()"]
    A4["methods"] --> B4["Functions + useCallback()"]
    A5["v-if / v-show"] --> B5["{condition && <Component />}"]
    A6["v-for"] --> B6[".map()"]
    A7["v-model"] --> B7["value + onChange"]
    A8["$refs"] --> B8["useRef()"]
    A9["this.$emit"] --> B9["props.onEvent()"]
```

### Syntax Quick Lookup

| Vue 2                       | React                                                  |
| --------------------------- | ------------------------------------------------------ |
| `{{ variable }}`            | `{variable}`                                           |
| `v-if="condition"`          | `{condition && <Component />}`                         |
| `v-for="item in items"`     | `{items.map(item => ...)}`                             |
| `@click="handler"`          | `onClick={handler}`                                    |
| `:prop="value"`             | `prop={value}`                                         |
| `v-model="data"`            | `value={data} onChange={e => setData(e.target.value)}` |
| `<slot />`                  | `{props.children}`                                     |
| `this.$refs.input`          | `inputRef.current`                                     |
| `this.$emit('event', data)` | `props.onEvent(data)`                                  |

### Happy Coding! 🚀

```
Remember: You're not learning a new paradigm,
just a new way to express what you already know!
```

---

**End of Presentation**

_Questions? Let's explore the demo components together!_ 🎉
