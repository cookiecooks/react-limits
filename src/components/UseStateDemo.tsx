import { Container, Stack, Divider } from "@mui/material";
import StateRefBasicDemo from "./StateRefBasicDemo";
import StateRefStaleDemo from "./StateRefStaleDemo";

export default function UseStateDemo() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Stack spacing={4}>
        <StateRefBasicDemo />
        <Divider sx={{ my: 4 }} />
        <StateRefStaleDemo />
      </Stack>
    </Container>
  );
}
