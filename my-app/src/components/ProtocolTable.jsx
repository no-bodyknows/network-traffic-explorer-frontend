import { Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody, LinearProgress } from "@mui/material";

export default function ProtocolTable({ protocols }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Protocol Distribution</Typography>

        {!protocols.length ? (
          <Typography>No data available</Typography>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Protocol</TableCell>
                <TableCell>Count</TableCell>
                <TableCell>Share</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {protocols.map((p) => {
                const total = protocols.reduce((sum, x) => sum + x.count, 0);
                const pct = total ? (p.count / total) * 100 : 0;
                return (
                  <TableRow key={p.protocol}>
                    <TableCell>{p.protocol}</TableCell>
                    <TableCell>{p.count}</TableCell>
                    <TableCell>
                      <LinearProgress variant="determinate" value={pct} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
