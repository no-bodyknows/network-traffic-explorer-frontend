import { useEffect, useState } from "react";
import { api } from "../api/api";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

export default function TopTalkersTable() {
  const [rows, setRows] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    console.log("TopTalkersTable mounted");

    api.get("/top-talkers?n=10")
      .then((res) => {
        setRows(res.data.top_by_bytes);
        setErrorMsg("");
      })
      .catch((err) => {
        console.error("Error fetching top talkers:", err);

        if (err.response?.status === 400) {
          setErrorMsg("Upload a CSV first.");
        } else {
          setErrorMsg("Failed to fetch data.");
        }
      });
  }, []);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Top Talkers</Typography>

        {errorMsg && (
          <Typography color="error" sx={{ mt: 1 }}>
            {errorMsg}
          </Typography>
        )}

        {rows.length > 0 && (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Src IP</TableCell>
                <TableCell>Bytes</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.src_ip}>
                  <TableCell>{r.src_ip}</TableCell>
                  <TableCell>{r.bytes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
