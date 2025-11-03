import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Box,
} from "@mui/material";

export default function StateRefStaleDemo() {
  console.log("🔄 StateRefStaleDemo render");

  const [count, setCount] = useState<number>(0);

  // ❌ BAD: Multiple successive calls with stale state
  const incrementThreeTimesStale = () => {
    console.log("⚠️ Stale: Starting with count =", count);
    setCount(count + 1); // All three use the same captured value
    setCount(count + 1);
    setCount(count + 1);
    console.log("⚠️ Stale: Expected 3, will only increment by 1");
  };

  // ✅ GOOD: Multiple successive calls with functional update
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
          Multiple successive setState calls with the same captured value vs
          functional updates.
        </Typography>

        <Stack spacing={2}>
          <Box>
            <Typography variant="body1">
              Counter: <strong>{count}</strong>
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              color="error"
              onClick={incrementThreeTimesStale}
              fullWidth
            >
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
        </Stack>
      </CardContent>
    </Card>
  );
}
