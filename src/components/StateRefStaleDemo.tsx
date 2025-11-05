import { useState } from "react";
import { Card, CardContent, Typography, Button, Stack, Box, Paper } from "@mui/material";

export default function StateRefStaleDemo() {
  console.log("🔄 StateRefStaleDemo render");

  const [count, setCount] = useState<number>(0);

  const incrementThreeTimesStale = () => {
    console.log("⚠️ Stale: Starting with count =", count);
    setCount(count + 1); // All three use the same captured value
    setCount(count + 1);
    setCount(count + 1);
    console.log("⚠️ Stale: Expected 3, will only increment by 1");
  };

  const incrementThreeTimesFunctional = () => {
    console.log("✅ Functional: Starting with count =", count);
    setCount((prev) => prev + 1); // Each gets the latest value
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    console.log("✅ Functional: Will correctly increment by 3");
  };

  return (
    <Card elevation={2}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          Stale State Problem
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          Multiple successive setState calls with the same captured value vs functional updates.
        </Typography>

        <Stack spacing={2}>
          <Box>
            <Typography variant="body1">
              Counter: <strong>{count}</strong>
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" color="error" onClick={incrementThreeTimesStale} fullWidth>
              ❌ +3 Stale (only +1)
            </Button>
            <Button
              variant="contained"
              color="success"
              onClick={incrementThreeTimesFunctional}
              fullWidth
            >
              ✅ +3 Functional
            </Button>
          </Stack>

          <Button variant="outlined" onClick={() => setCount(0)} size="small">
            Reset
          </Button>

          {/* Key Takeaways */}
          <Paper elevation={3} sx={{ p: 3, bgcolor: "#e3f2fd" }}>
            <Stack spacing={1}>
              <Typography variant="body2">
                • <strong>Stale state problem:</strong> Multiple setState calls in the same function
                use the same captured value
              </Typography>
              <Typography variant="body2">
                • <strong>❌ Bad:</strong> setCount(count + 1) three times only adds 1, not 3
              </Typography>
              <Typography variant="body2">
                • <strong>✅ Good:</strong> setCount(prev =&gt; prev + 1) uses functional updates to
                get the latest value
              </Typography>
              <Typography variant="body2">
                • <strong>Best practice:</strong> Always use functional updates when new state
                depends on previous state
              </Typography>
              <Typography variant="body2">
                • <strong>Why it matters:</strong> Prevents bugs in async operations, event
                handlers, and batched updates
              </Typography>
            </Stack>
          </Paper>
        </Stack>
      </CardContent>
    </Card>
  );
}
