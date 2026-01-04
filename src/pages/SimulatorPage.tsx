import { Card, CardContent, Typography } from "@mui/material";

export function SimulatorPage() {
    return (
        <Card>
            <CardContent>
                <Typography variant="h5" gutterBottom>
                    Sensor Simulator (Locked)
                </Typography>
                <Typography color="text.secondary">
                    Password-gated demo simulator. Generates deterministic sensor data and can
                    inject excursions/tampering for the story.
                </Typography>
            </CardContent>
        </Card>
    );
}