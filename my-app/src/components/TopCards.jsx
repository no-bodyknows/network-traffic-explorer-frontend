import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function TopCards({ summary }) {
  return (
    <Grid container spacing={2}>
      
      <Grid xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Dataset Loaded</Typography>
            <Typography variant="h4">
              {summary ? "✔" : "--"}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Total Rows</Typography>
            <Typography variant="h4">
              {summary ? summary.rows : "--"}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Anomalies</Typography>
            <Typography variant="h4">
              {summary ? summary.zscore_anomaly_count : "--"}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

    </Grid>
  );
}




