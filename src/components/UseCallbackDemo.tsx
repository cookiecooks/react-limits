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

// Shared Stats component to show render count
function Stats({
  renderCount,
  color,
}: {
  renderCount: number;
  color: "error" | "warning" | "success";
}) {
  return (
    <Box sx={{ mt: 2 }}>
      <Chip label={`Rendered: ${renderCount}x`} size="small" color={color} />
    </Box>
  );
}

// 1️⃣ No React.memo - child ALWAYS re-renders
function ChildNoMemo() {
  const renderCount = React.useRef(0);
  renderCount.current += 1;
  console.log("❌ ChildNoMemo rendered");
  return (
    <Paper elevation={1} sx={{ p: 2, bgcolor: "#ffebee" }}>
      <Typography variant="subtitle1" fontWeight="bold">
        1️⃣ No React.memo
      </Typography>
      <Typography variant="caption">
        ❌ Child ALWAYS re-renders when parent re-renders (no optimization)
      </Typography>
      <Stats renderCount={renderCount.current} color="error" />
    </Paper>
  );
}

// 2️⃣ React.memo but NEW function each time - still re-renders!
const ChildWithMemoButNewFunction = React.memo(
  ({ onAction }: { onAction: () => void }) => {
    const renderCount = React.useRef(0);
    renderCount.current += 1;
    console.log("⚠️ ChildWithMemoButNewFunction rendered");
    void onAction;
    return (
      <Paper elevation={1} sx={{ p: 2, bgcolor: "#fff3e0" }}>
        <Typography variant="subtitle1" fontWeight="bold">
          2️⃣ React.memo + New Function Each Render
        </Typography>
        <Typography variant="caption">
          ⚠️ React.memo compares props by reference. New function = new
          reference = child re-renders!
        </Typography>
        <Stats renderCount={renderCount.current} color="warning" />
      </Paper>
    );
  }
);

// 3️⃣ React.memo WITH useCallback - optimized!
const ChildOptimized = React.memo(({ onAction }: { onAction: () => void }) => {
  const renderCount = React.useRef(0);
  renderCount.current += 1;
  console.log("✅ ChildOptimized rendered");
  void onAction;
  return (
    <Paper elevation={1} sx={{ p: 2, bgcolor: "#e8f5e9" }}>
      <Typography variant="subtitle1" fontWeight="bold">
        3️⃣ React.memo + useCallback (Optimized)
      </Typography>
      <Typography variant="caption">
        ✅ useCallback returns same function reference. React.memo sees no prop
        change = child doesn't re-render!
      </Typography>
      <Stats renderCount={renderCount.current} color="success" />
    </Paper>
  );
});

export default function UseCallbackDemo(): React.ReactElement {
  const [unrelatedState, setUnrelatedState] = React.useState(0);
  console.log("### Parent rendered");

  // ❌ New function created every render
  const handleAction = () => {
    console.log("Action triggered");
  };

  // ✅ Same function reference every render
  const handleActionMemoized = React.useCallback(() => {
    console.log("Memoized action triggered");
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom>
            useCallback Explained: Step-by-Step
          </Typography>

          <Stack spacing={3}>
            <Box>
              <Button
                variant="contained"
                onClick={() => setUnrelatedState((x) => x + 1)}
              >
                Trigger Parent Re-render ({unrelatedState})
              </Button>
            </Box>

            <ChildNoMemo />
            <ChildWithMemoButNewFunction onAction={handleAction} />
            <ChildOptimized onAction={handleActionMemoized} />

            <Paper elevation={3} sx={{ p: 3, bgcolor: "#e3f2fd" }}>
              <Stack spacing={1}>
                <Typography variant="body2">
                  • <strong>Functions are recreated</strong> on every render by
                  default
                </Typography>
                <Typography variant="body2">
                  • <strong>React.memo</strong> compares props by reference (not
                  by what the function does)
                </Typography>
                <Typography variant="body2">
                  • <strong>useCallback</strong> returns the same function
                  reference across renders
                </Typography>
                <Typography variant="body2">
                  • <strong>Use both together</strong> when passing functions to
                  memoized children
                </Typography>
              </Stack>
            </Paper>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
