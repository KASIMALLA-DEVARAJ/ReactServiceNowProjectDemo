import React, { useMemo, useState } from "react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import {
  AppBar, Toolbar, Tabs, Tab, Typography, Container,
  ThemeProvider, createTheme, CssBaseline, Snackbar, Alert
} from "@mui/material";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Test from "./pages/Test.jsx";
import Login from "./pages/Login.jsx";

export default function App() {
  const location = useLocation();
  const [snack, setSnack] = useState({ open: false, message: "", severity: "success" });

  // Map url -> selected tab index
  const routes = ["/", "/about", "/test", "/login"];
  const tabIndex = Math.max(0, routes.indexOf(location.pathname));

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode: "light", primary: { main: "#1976d2" }, background: { default: "#f7f9fc" } },
        shape: { borderRadius: 16 },
        typography: { h4: { fontWeight: 700 }, h5: { fontWeight: 700 } }
      }),
    []
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0.2 }}>
            MyReactApp
          </Typography>

          <Tabs value={tabIndex} textColor="primary" indicatorColor="primary" sx={{ ml: 2 }}>
            <Tab label="Home" component={NavLink} to="/" />
            <Tab label="About" component={NavLink} to="/about" />
            <Tab label="Test" component={NavLink} to="/test" />
            <Tab label="Login" component={NavLink} to="/login" />
          </Tabs>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/test" element={<Test />} />
          <Route path="/login" element={<Login onLogin={(msg, sev = "success") =>
            setSnack({ open: true, message: msg, severity: sev })
          } />} />
        </Routes>
      </Container>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snack.severity} variant="filled" sx={{ width: "100%" }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
