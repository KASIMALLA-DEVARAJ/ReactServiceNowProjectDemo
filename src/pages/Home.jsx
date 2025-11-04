import React from "react";
import { Card, CardContent, Stack, Typography, Button } from "@mui/material";
// import { useNavigate } from "react-router-dom";

export default function Home() {
    
    return (
        <Stack spacing={3}>
            <Typography variant="h4">Welcome</Typography>
            <Typography>
                Welcome to My project.
            </Typography>
            <Card>
                <CardContent>
                    This is Home Page.
                </CardContent>
            </Card>
        </Stack>
    );
}
