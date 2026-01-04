import { Outlet, Link as RouterLink } from "react-router-dom";
import { AppBar, Box, Container, Link, Toolbar, Typography, Stack, } from "@mui/material";

export function AppLayout() {
    return (
        <Box sx={{ minHeight: "100vh" }}>
            <AppBar position="sticky" elevation={0}>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Supply Chain Attestation (Buyer)
                    </Typography>
                </Toolbar>

                <Stack direction="row" spacing={2}>
                    <Link component={RouterLink} to="/" color="inherit" underline="hover">
                        Verify
                    </Link>
                    <Link
                        component={RouterLink}
                        to="/simulator"
                        color="inherit"
                        underline="hover"
                    >
                        Simulator
                    </Link>
                </Stack>
            </AppBar>
            <Container sx={{ py: 4 }}>
                <Outlet />
            </Container>
        </Box>
    );
}