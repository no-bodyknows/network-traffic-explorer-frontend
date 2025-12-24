import { Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

export default function AlertsTable({ alerts }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Port Scan Alerts</Typography>

        {!alerts.length ? "No alerts" : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Time</TableCell>
                <TableCell>Src IP</TableCell>
                <TableCell>Ports</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {alerts.map((a, i) => (
                <TableRow key={i}>
                  <TableCell>{new Date(a.time).toLocaleString()}</TableCell>
                  <TableCell>{a.src_ip}</TableCell>
                  <TableCell>{a.distinct_dst_ports}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
