import React, { useMemo } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Box,
  Paper,
  Chip,
} from "@mui/material";

// 1️⃣ BASELINE: Regular component WITHOUT React.memo
function ChildWithoutMemo({ name }: { name: string }) {
  const renderCount = React.useRef(0);
  renderCount.current += 1;

  console.log("❌ ChildWithoutMemo rendered");
  return (
    <Box>
      <Typography variant="body1">Hello, {name}</Typography>
      <Chip
        label={`Rendered: ${renderCount.current} times`}
        size="small"
        color="error"
        sx={{ mt: 1 }}
      />
    </Box>
  );
}

// 2️⃣ WITH React.memo + Primitive Prop (string)
const ChildWithMemoPrimitive = React.memo(function ChildWithMemoPrimitive({
  name,
}: {
  name: string;
}) {
  const renderCount = React.useRef(0);
  renderCount.current += 1;

  console.log("✅ ChildWithMemoPrimitive rendered");
  return (
    <Box>
      <Typography variant="body1">Hello, {name}</Typography>
      <Chip
        label={`Rendered: ${renderCount.current} times`}
        size="small"
        color="success"
        sx={{ mt: 1 }}
      />
    </Box>
  );
});

// 3️⃣ WITH React.memo + Object Prop (but object created inline - BROKEN)
const ChildWithMemoObjectInline = React.memo(
  function ChildWithMemoObjectInline({ info }: { info: { name: string } }) {
    const renderCount = React.useRef(0);
    renderCount.current += 1;

    console.log("⚠️ ChildWithMemoObjectInline rendered");
    return (
      <Box>
        <Typography variant="body1">Hello, {info.name}</Typography>
        <Chip
          label={`Rendered: ${renderCount.current} times`}
          size="small"
          color="warning"
          sx={{ mt: 1 }}
        />
      </Box>
    );
  }
);

// 4️⃣ WITH React.memo + Memoized Object Prop (FIXED)
const ChildWithMemoObjectMemoized = React.memo(
  function ChildWithMemoObjectMemoized({ info }: { info: { name: string } }) {
    const renderCount = React.useRef(0);
    renderCount.current += 1;

    console.log("✅ ChildWithMemoObjectMemoized rendered");
    return (
      <Box>
        <Typography variant="body1">Hello, {info.name}</Typography>
        <Chip
          label={`Rendered: ${renderCount.current} times`}
          size="small"
          color="success"
          sx={{ mt: 1 }}
        />
      </Box>
    );
  }
);

export default function MemoDemo() {
  const [count, setCount] = React.useState(0);

  // ❌ BAD: Object created on every render - new reference each time!
  const inlineObject = { name: "Bob" };

  // ✅ GOOD: Object memoized - same reference across renders
  const memoizedObject = useMemo(() => ({ name: "Charlie" }), []);

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom>
            React.memo Explained: Step-by-Step
          </Typography>
          <Stack spacing={3}>
            <Box>
              <Typography variant="h6" component="p">
                Parent Component Count: <strong>{count}</strong>
              </Typography>
            </Box>

            <Button
              variant="contained"
              onClick={() => setCount((c) => c + 1)}
              size="large"
            >
              Increment Count (Re-render Parent)
            </Button>

            {/* Scenario 1: No Memoization */}
            <Paper elevation={1} sx={{ p: 2, bgcolor: "#ffebee" }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                1️⃣ WITHOUT React.memo
              </Typography>
              <Typography
                variant="caption"
                display="block"
                mb={2}
                color="text.secondary"
              >
                ❌ Re-renders every time parent re-renders (even though props
                don't change)
              </Typography>
              <ChildWithoutMemo name="Alice" />
            </Paper>

            {/* Scenario 2: With memo + primitive */}
            <Paper elevation={1} sx={{ p: 2, bgcolor: "#e8f5e9" }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                2️⃣ WITH React.memo + String Prop
              </Typography>
              <Typography
                variant="caption"
                display="block"
                mb={2}
                color="text.secondary"
              >
                ✅ Won't re-render! String "Alice" is the same value every time
              </Typography>
              <ChildWithMemoPrimitive name="Alice" />
            </Paper>

            {/* Scenario 3: With memo + inline object */}
            <Paper elevation={1} sx={{ p: 2, bgcolor: "#fff3e0" }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                3️⃣ WITH React.memo + Inline Object Prop
              </Typography>
              <Typography
                variant="caption"
                display="block"
                mb={2}
                color="text.secondary"
              >
                ⚠️ Still re-renders! The object is created inside the component,
                so it's a NEW reference every render
              </Typography>
              <Typography
                variant="caption"
                display="block"
                mb={1}
                fontFamily="monospace"
                sx={{ bgcolor: "#fafafa", p: 1 }}
              >
                {`const inlineObject = { name: "Bob" }; // ❌ New object every render`}
              </Typography>
              <ChildWithMemoObjectInline info={inlineObject} />
            </Paper>

            {/* Scenario 4: With memo + memoized object */}
            <Paper elevation={1} sx={{ p: 2, bgcolor: "#e8f5e9" }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                4️⃣ WITH React.memo + useMemo Object Prop
              </Typography>
              <Typography
                variant="caption"
                display="block"
                mb={2}
                color="text.secondary"
              >
                ✅ Won't re-render! useMemo keeps the same object reference
                across renders
              </Typography>
              <Typography
                variant="caption"
                display="block"
                mb={1}
                fontFamily="monospace"
                sx={{ bgcolor: "#fafafa", p: 1 }}
              >
                {`const memoizedObject = useMemo(() => ({ name: "Charlie" }), []); // ✅ Same reference`}
              </Typography>
              <ChildWithMemoObjectMemoized info={memoizedObject} />
            </Paper>

            {/* Key Takeaways */}
            <Paper elevation={3} sx={{ p: 3, bgcolor: "#e3f2fd" }}>
              <Typography variant="h6" gutterBottom>
                📚 Key Takeaways
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">
                  • <strong>React.memo</strong> prevents re-renders by comparing
                  props with shallow equality
                </Typography>
                <Typography variant="body2">
                  • <strong>Primitive values</strong> (string, number, boolean)
                  work great with React.memo
                </Typography>
                <Typography variant="body2">
                  • <strong>Objects/Arrays</strong> need stable references - use
                  useMemo or move outside component
                </Typography>
                <Typography variant="body2">
                  • <strong>Without React.memo</strong>, components re-render
                  whenever parent re-renders
                </Typography>
              </Stack>
            </Paper>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
