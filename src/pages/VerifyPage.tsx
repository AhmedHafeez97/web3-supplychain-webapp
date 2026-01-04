import { Card, CardContent, Typography } from "@mui/material";

export function VerifyPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Verify an Attestation
        </Typography>
        <Typography color="text.secondary">
          Upload records.jsonl, paste batch label, and verify against Sepolia.
        </Typography>
      </CardContent>
    </Card>
  );
}
