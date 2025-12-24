import { Card, CardContent, Button, Typography, LinearProgress } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

export default function UploadCard({ file, setFile, onUpload, loading, uploadStatus }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Upload CSV
        </Typography>

        {/* FILE INPUT */}
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ marginTop: "8px", marginBottom: "8px" }}
        />

        {/* UPLOAD BUTTON */}
        <Button
          variant="contained"
          startIcon={<CloudUploadIcon />}
          sx={{ mt: 1 }}
          onClick={onUpload}
          disabled={loading}
        >
          Upload
        </Button>

        {/* PROGRESS */}
        {loading && <LinearProgress sx={{ mt: 1 }} />}

        {/* STATUS */}
        <Typography variant="body2" sx={{ mt: 1 }}>
          {uploadStatus}
        </Typography>
      </CardContent>
    </Card>
  );
}


