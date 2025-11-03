import { AppBar, Toolbar, Button, Typography, Box } from "@mui/material";
import { Link } from "react-router-dom";

export default function AppNavBar() {
  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "inherit",
            fontWeight: 600,
            mr: 2,
          }}
        >
          React Hooks Demo
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <Button component={Link} to="/use-state" color="inherit">
          useState
        </Button>
        <Button component={Link} to="/use-effect" color="inherit">
          useEffect
        </Button>
        <Button component={Link} to="/memo-demo" color="inherit">
          React.memo
        </Button>
        <Button component={Link} to="/use-memo" color="inherit">
          useMemo
        </Button>
        <Button component={Link} to="/use-callback" color="inherit">
          useCallback
        </Button>
      </Toolbar>
    </AppBar>
  );
}
