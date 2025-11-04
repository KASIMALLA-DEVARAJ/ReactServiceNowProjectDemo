import React from "react";
import { Paper, Typography, Divider, Stack, Chip } from "@mui/material";

export default function About() {
    return (
        <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>About This Demo</Typography>
            <Typography gutterBottom>
                This is about page.
            </Typography>
            <Divider sx={{ my: 2 }} />
            
        </Paper>
    );
}
