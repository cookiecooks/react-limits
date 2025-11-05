import { useEffect, useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  ButtonGroup,
  Stack,
  Box,
  Chip,
  Divider,
  Paper,
} from "@mui/material";

export default function UseEffectDemo() {
  console.log("🔄 Parent Render");

  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  // 1) Mount-only effect — runs once after first render
  useEffect(() => {
    console.log("🟢 Mount effect");
    setMessage("Component mounted! 🎉");
    return () => {
      console.log("🔴 Unmount cleanup");
    };
  }, []);

  // 2) Runs after every render — no dependency array
  useEffect(() => {
    console.log("🟡 Every render effect");
    return () => {
      console.log("🟡 Every render cleanup");
    };
  });

  // 3) Runs when `dependency array` changes — dependency array
  useEffect(() => {
    console.log(`🔵 Count effect (${count})`);
    document.title = `Count: ${count}`;

    return () => {
      console.log(`🔵 Count cleanup`);
      document.title = "CLEANED";
    };
  }, [count]);

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom>
            useEffect Lifecycle Demo
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Open the browser console to see when each useEffect runs. Click the buttons and watch
            the console logs.
          </Typography>

          <Stack spacing={3}>
            {/* Main Counter */}
            <Box>
              <Typography variant="h5" gutterBottom>
                Count: <strong>{count}</strong>
              </Typography>
              <ButtonGroup variant="contained">
                <Button onClick={() => setCount((c) => c + 1)}>Increment</Button>
                <Button onClick={() => setCount((c) => c - 1)}>Decrement</Button>
              </ButtonGroup>
            </Box>

            <Divider />

            {/* Effect Patterns Explanation */}
            <Stack spacing={2}>
              <Box>
                <Chip
                  label="useEffect(() => {...}, [])"
                  color="success"
                  size="small"
                  sx={{ mb: 0.5 }}
                />
                <Typography variant="body2" color="text.secondary">
                  <strong>Runs once on mount:</strong> {message}
                </Typography>
              </Box>

              <Box>
                <Chip
                  label="useEffect(() => {...})"
                  color="warning"
                  size="small"
                  sx={{ mb: 0.5 }}
                />
                <Typography variant="body2" color="text.secondary">
                  <strong>Runs after every render:</strong> Check console logs
                </Typography>
              </Box>

              <Box>
                <Chip
                  label="useEffect(() => {...}, [count])"
                  color="primary"
                  size="small"
                  sx={{ mb: 0.5 }}
                />
                <Typography variant="body2" color="text.secondary">
                  <strong>Runs when count changes:</strong> Browser tab title = "Count: {count}"
                </Typography>
              </Box>
            </Stack>
            {/* Key Takeaways */}
            <Paper elevation={3} sx={{ p: 3, bgcolor: "#e3f2fd" }}>
              <Stack spacing={1}>
                <Typography variant="body2">
                  • <strong>Empty dependency array []</strong> runs the effect only once after the
                  initial mount
                </Typography>
                <Typography variant="body2">
                  • <strong>No dependency array</strong> runs the effect after every render (usually
                  avoid this!)
                </Typography>
                <Typography variant="body2">
                  • <strong>Specific dependencies [count]</strong> runs the effect only when those
                  values change
                </Typography>
                <Typography variant="body2">
                  • <strong>Cleanup functions</strong> run before the next effect and on unmount
                </Typography>
                <Typography variant="body2">
                  • <strong>Common use cases:</strong> API calls, subscriptions, DOM manipulation,
                  timers
                </Typography>
              </Stack>
            </Paper>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
