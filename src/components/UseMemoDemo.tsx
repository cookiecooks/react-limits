import React from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Paper,
  Stack,
  Box,
  Chip,
} from "@mui/material";

function expensiveCalculation(num: number): number {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  let waste = 0;
  for (let i = 0; i < 100_000_000; i++) {
    waste += i;
  }
  if (waste < 0) console.log(waste); // Prevent optimization

  return result;
}

// Shared rendering logic
function Stats({
  renderCount,
  computeCount,
  result,
  color,
}: {
  renderCount: number;
  computeCount: number;
  result: number;
  color: "error" | "warning" | "success";
}) {
  return (
    <Box>
      <Typography variant="body1" gutterBottom>
        Factorial: <strong>{result}</strong>
      </Typography>
      <Stack direction="row" spacing={1}>
        <Chip label={`Rendered: ${renderCount}x`} size="small" color={color} />
        <Chip label={`Computed: ${computeCount}x`} size="small" color={color} />
      </Stack>
    </Box>
  );
}

// 1️⃣ No optimization
function NoOptimization({ num }: { num: number }) {
  const renderCount = React.useRef(0);
  const computeCount = React.useRef(0);
  renderCount.current += 1;
  console.log("❌ NoOptimization: rendering");
  computeCount.current += 1;
  const result = expensiveCalculation(num);
  return (
    <Stats
      renderCount={renderCount.current}
      computeCount={computeCount.current}
      result={result}
      color="error"
    />
  );
}

// 2️⃣ Only React.memo
const OnlyReactMemo = React.memo(({ num }: { num: number }) => {
  const renderCount = React.useRef(0);
  const computeCount = React.useRef(0);
  renderCount.current += 1;
  console.log("⚠️ OnlyReactMemo: rendering");
  computeCount.current += 1;
  const result = expensiveCalculation(num);
  return (
    <Stats
      renderCount={renderCount.current}
      computeCount={computeCount.current}
      result={result}
      color="warning"
    />
  );
});

// 3️⃣ Only useMemo
function OnlyUseMemo({ num }: { num: number }) {
  const renderCount = React.useRef(0);
  const computeCount = React.useRef(0);
  renderCount.current += 1;
  console.log("⚠️ OnlyUseMemo: rendering");
  const result = React.useMemo(() => {
    computeCount.current += 1;
    return expensiveCalculation(num);
  }, [num]);
  return (
    <Stats
      renderCount={renderCount.current}
      computeCount={computeCount.current}
      result={result}
      color="warning"
    />
  );
}

// 4️⃣ Both optimizations
const BothOptimizations = React.memo(({ num }: { num: number }) => {
  const renderCount = React.useRef(0);
  const computeCount = React.useRef(0);
  renderCount.current += 1;
  console.log("✅ BothOptimizations: rendering");
  const result = React.useMemo(() => {
    computeCount.current += 1;
    return expensiveCalculation(num);
  }, [num]);
  return (
    <Stats
      renderCount={renderCount.current}
      computeCount={computeCount.current}
      result={result}
      color="success"
    />
  );
});

export default function UseMemoDemo(): React.ReactElement {
  const [num, setNum] = React.useState(10);
  const [unrelatedState, setUnrelatedState] = React.useState(0);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom>
            useMemo Explained: Step-by-Step
          </Typography>

          <Stack spacing={3}>
            <Box>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Test Controls:</strong>
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  variant="contained"
                  onClick={() => setNum((x) => x + 1)}
                  size="large"
                >
                  Change Number ({num})
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setUnrelatedState((t) => t + 1)}
                  size="large"
                >
                  Unrelated Re-render ({unrelatedState})
                </Button>
              </Stack>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mt: 1 }}
              >
                First button changes the number (should recompute). Second
                button triggers parent re-render (should NOT recompute if
                optimized).
              </Typography>
            </Box>

            {[
              {
                title: "1️⃣ No Optimization",
                desc: "❌ Component re-renders on every parent render AND recomputes every time",
                Component: NoOptimization,
                bgcolor: "#ffebee",
              },
              {
                title: "2️⃣ Only React.memo (No useMemo)",
                desc: "⚠️ Component won't re-render when parent re-renders, but when it DOES render (number changes), it recomputes",
                Component: OnlyReactMemo,
                bgcolor: "#fff3e0",
              },
              {
                title: "3️⃣ Only useMemo (No React.memo)",
                desc: "⚠️ Component re-renders on every parent render, but computation is cached (only runs when `num` changes)",
                Component: OnlyUseMemo,
                bgcolor: "#fff3e0",
              },
              {
                title: "4️⃣ React.memo + useMemo (Best Practice)",
                desc: "✅ Component won't re-render unnecessarily AND computation is cached",
                Component: BothOptimizations,
                bgcolor: "#e8f5e9",
              },
            ].map(({ title, desc, Component, bgcolor }) => (
              <Paper key={title} elevation={1} sx={{ p: 2, bgcolor }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  {title}
                </Typography>
                <Typography
                  variant="caption"
                  display="block"
                  mb={2}
                  color="text.secondary"
                >
                  {desc}
                </Typography>
                <Component num={num} />
              </Paper>
            ))}

            {/* Key Takeaways */}
            <Paper elevation={3} sx={{ p: 3, bgcolor: "#e3f2fd" }}>
              <Typography variant="h6" gutterBottom>
                📚 Key Takeaways
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">
                  • <strong>React.memo</strong> prevents the component from
                  re-rendering when parent re-renders
                </Typography>
                <Typography variant="body2">
                  • <strong>useMemo</strong> caches expensive calculations
                  inside a component
                </Typography>
                <Typography variant="body2">
                  • <strong>They solve different problems:</strong> Re-rendering
                  vs. Recomputation
                </Typography>
                <Typography variant="body2">
                  • <strong>Use both</strong> when you have expensive
                  calculations in a child component
                </Typography>
              </Stack>
            </Paper>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
