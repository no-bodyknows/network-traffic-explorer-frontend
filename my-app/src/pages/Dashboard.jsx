
import { Box, Grid, Toolbar } from "@mui/material";
import Sidebar from "../components/Sidebar";
import TopCards from "../components/TopCards";
import UploadCard from "../components/UploadCard";
import ProtocolTable from "../components/ProtocolTable";
import ChartsSection from "../components/ChartsSection";
import TopTalkersTable from "../components/TopTalkersTable";
import AlertsTable from "../components/AlertsTable";
import AnomalyTable from "../components/AnomalyTable";
import { api } from "../api/api";
import { useState, useEffect } from "react";

export default function Dashboard() {
  // FILE UPLOAD STATES
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // DATA FROM API
  const [summary, setSummary] = useState(null);
  const [protocols, setProtocols] = useState([]);
  const [topTalkers, setTopTalkers] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [anomalies, setAnomalies] = useState([]);

  // ========= API FETCH FUNCTIONS ========= //
  async function fetchSummary() {
    try {
      const res = await api.get("/download/summary");
      setSummary(res.data);
    } catch (err) {
      console.error("Summary error:", err);
    }
  }

  async function fetchProtocols() {
    try {
      const res = await api.get("/protocol-distribution");
      setProtocols(res.data.protocols || []);
    } catch (err) {
      console.error("Protocol error:", err);
    }
  }

  async function fetchTopTalkers() {
    try {
      const res = await api.get("/top-talkers?n=10");
      setTopTalkers(res.data.top_by_bytes || []);
    } catch (err) {
      console.error("Top talkers error:", err);
    }
  }

  async function fetchAlerts() {
    try {
      const res = await api.get("/alerts/portscan");
      setAlerts(res.data.alerts || []);
    } catch (err) {
      console.error("Alerts error:", err);
    }
  }

  async function fetchAnomalies() {
    try {
      const res = await api.get("/anomalies/zscore");
      setAnomalies(res.data.anomalies || []);
    } catch (err) {
      console.error("Anomaly error:", err);
    }
  }

  // ========= LOAD ALL DATA ON PAGE LOAD ========= //
  useEffect(() => {
    fetchSummary();
    fetchProtocols();
    fetchTopTalkers();
    fetchAlerts();
    fetchAnomalies();
  }, []);

  // ========= FILE UPLOAD HANDLER ========= //
  const handleUpload = async () => {
    if (!file) {
      setUploadStatus("Please select a file first.");
      return;
    }

    setLoading(true);
    setUploadStatus("Uploading...");

    try {
      const formData = new FormData();
      formData.append("file", file);

      await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setUploadStatus("Upload successful ✔");

      // REFRESH ALL SECTIONS
      fetchSummary();
      fetchProtocols();
      fetchTopTalkers();
      fetchAlerts();
      fetchAnomalies();

    } catch (err) {
      console.error("Upload error:", err);
      setUploadStatus("Upload failed ❌");
    }

    setLoading(false);
  };

  // ========= UI ========== //
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />

        {/* TOP CARDS */}
        <TopCards summary={summary} protocols={protocols} />

        {/* FIRST GRID: UPLOAD + PROTOCOL TABLE */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid xs={12} md={4}>
            <UploadCard
              file={file}
              setFile={setFile}
              loading={loading}
              uploadStatus={uploadStatus}
              onUpload={handleUpload}
            />
          </Grid>

          <Grid xs={12} md={8}>
            <ProtocolTable protocols={protocols} />
          </Grid>
        </Grid>

        {/* CHARTS */}
        <ChartsSection />

        {/* SECOND GRID: TOP TALKERS + ALERTS + ANOMALIES */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid xs={12} md={4}>
            <TopTalkersTable rows={topTalkers} />
          </Grid>

          <Grid xs={12} md={4}>
            <AlertsTable alerts={alerts} />
          </Grid>

          <Grid xs={12} md={4}>
            <AnomalyTable anomalies={anomalies} />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
