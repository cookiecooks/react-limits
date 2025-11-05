import { useRef, useState } from "react";
import { Card, CardContent, Typography, Button, Stack, Paper } from "@mui/material";

export default function StateRefBasicDemo() {
  console.log("🔄 StateRefBasicDemo render");

  const [count, setCount] = useState<number>(0);
  const refCounter = useRef(10);

  const incrementRef = () => {
    refCounter.current += 1;
  };

  return (
    <Card elevation={2}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          useState vs useRef
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          State changes trigger re-renders, ref changes don't. Check console.
        </Typography>

        <Stack spacing={2}>
          <Stack direction="row" spacing={3}>
            <Typography variant="body1">
              State: <strong>{count}</strong>
            </Typography>
            <Typography variant="body1">
              Ref: <strong>{refCounter.current}</strong>
            </Typography>
          </Stack>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={() => setCount(count + 1)} fullWidth>
              Increment State
            </Button>
            <Button variant="contained" onClick={incrementRef} fullWidth>
              Increment Ref
            </Button>
          </Stack>

          {/* Key Takeaways */}
          <Paper elevation={3} sx={{ p: 3, bgcolor: "#e3f2fd" }}>
            <Stack spacing={1}>
              <Typography variant="body2">
                • <strong>useState</strong> triggers re-renders when updated, causing UI to reflect
                the new value
              </Typography>
              <Typography variant="body2">
                • <strong>useRef</strong> does NOT trigger re-renders when changed, value persists
                across renders
              </Typography>
              <Typography variant="body2">
                • <strong>Use useState</strong> for data that affects what you see on screen
              </Typography>
              <Typography variant="body2">
                • <strong>Use useRef</strong> for values that need to persist but don't affect
                rendering (DOM refs, timers, previous values)
              </Typography>
            </Stack>
          </Paper>
        </Stack>
      </CardContent>
    </Card>
  );
}
