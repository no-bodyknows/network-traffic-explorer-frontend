import { Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

export default function AnomalyTable({ anomalies }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Anomalies</Typography>

        {!anomalies.length ? "No anomalies" : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Time</TableCell>
                <TableCell>Bytes</TableCell>
                <TableCell>Z-score</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {anomalies.map((a, i) => (
                <TableRow key={i}>
                  <TableCell>{new Date(a.time).toLocaleString()}</TableCell>
                  <TableCell>{a.bytes}</TableCell>
                  <TableCell>{a.z.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
