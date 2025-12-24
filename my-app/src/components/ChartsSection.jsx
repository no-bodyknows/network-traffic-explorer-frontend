
import { Card, CardContent, Grid, Typography } from "@mui/material";
import { API_BASE } from "../api/api";

export default function ChartsSection() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Bytes per Minute</Typography>
            <img
              src={`${API_BASE}/timeseries/bytes.png`}
              style={{ width: "100%", borderRadius: 12 }}
            />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6">Protocol Heatmap</Typography>
            <img
              src={`${API_BASE}/heatmap/top-src-protocol.png`}
              style={{ width: "100%", borderRadius: 12 }}
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
