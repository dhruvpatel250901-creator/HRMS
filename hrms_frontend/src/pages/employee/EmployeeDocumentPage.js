import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  Paper,
  Divider,
  CircularProgress,
  Snackbar,
  Alert,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Skeleton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

import UploadFileIcon from "@mui/icons-material/UploadFile";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";
import ErrorIcon from "@mui/icons-material/Error";
import DashboardIcon from "@mui/icons-material/Dashboard";

import {
  getDocuments,
  uploadDocument,
  viewDocument,
  deleteDocument,
} from "../../api/documentApi";

export default function DocumentPage() {
  const [rows, setRows] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const loadDocuments = async () => {
    setLoading(true);
    try {
      const res = await getDocuments();
      setRows(res.data);
    } catch {
      setError("Failed to load documents");
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleUpload = async () => {
    if (!file) return;

    setActionLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("documentType", "Other");
      formData.append("remarks", "");

      await uploadDocument(formData);

      setSuccessMessage(`Document "${file.name}" uploaded successfully`);
      setSnackbarOpen(true);

      setFile(null);
      await loadDocuments();
    } catch {
      setError("Upload failed");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDownload = async (id, fileName = "document") => {
    try {
      const res = await viewDocument(id);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError("Download failed");
      setSnackbarOpen(true);
    }
  };

  const openDeleteConfirm = (row) => {
    setSelectedDoc(row);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDoc) return;

    setActionLoading(true);
    try {
      await deleteDocument(selectedDoc.id);

      setSuccessMessage(
        `Document "${selectedDoc.fileName}" deleted successfully`,
      );
      setSnackbarOpen(true);

      await loadDocuments();
    } catch {
      setError("Delete failed");
      setSnackbarOpen(true);
    } finally {
      setActionLoading(false);
      setConfirmOpen(false);
      setSelectedDoc(null);
    }
  };

  const columns = [
    {
      field: "id",
      headerName: "#",
      width: 90,
      renderCell: (params) => rows.indexOf(params.row) + 1,
    },
    {
      field: "fileName",
      headerName: "File Name",
      flex: 1,
      minWidth: 220,
    },
    {
      field: "actions",
      headerName: "Actions",
      minWidth: 260,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            startIcon={<DownloadIcon />}
            onClick={() => handleDownload(params.row.id, params.row.fileName)}
            sx={{
              borderRadius: 2,
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              },
              transition: "all 0.2s ease-in-out",
            }}
          >
            Download
          </Button>

          <Button
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            disabled={actionLoading}
            onClick={() => openDeleteConfirm(params.row)}
            sx={{
              borderRadius: 2,
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              },
              transition: "all 0.2s ease-in-out",
            }}
          >
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  const skeletonRows = Array.from({ length: 5 }, (_, index) => ({
    id: `skeleton-${index}`,
    fileName: <Skeleton variant="text" width={200} />,
    actions: <Skeleton variant="rectangular" width={200} height={36} />,
  }));

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        maxWidth: 1400,
        mx: "auto",
        background: "linear-gradient(135deg, #f5f7fa 0%, #e3f2fd 100%)",
        minHeight: "100vh",
        borderRadius: 2,
      }}
    >
      <Stack
        direction="row"
        spacing={3}
        alignItems="center"
        mb={5}
        justifyContent={{ xs: "center", md: "flex-start" }}
      >
        <Avatar sx={{ bgcolor: "primary.main", width: 64, height: 64, boxShadow: 3 }}>
          <DashboardIcon sx={{ fontSize: 36, color: "white" }} />
        </Avatar>
        <Box>
          <Typography
            variant="h3"
            fontWeight={900}
            sx={{
              color: "primary.main",
              textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
            }}
          >
            Documents
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
            Upload and manage your documents securely.
          </Typography>
        </Box>
      </Stack>

      <Paper
        elevation={8}
        sx={{
          p: 4,
          mb: 5,
          borderRadius: 5,
          background: "linear-gradient(135deg, #ffffff 0%, #e8f5e8 100%)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
          transition: "transform 0.2s",
          "&:hover": { transform: "translateY(-4px)" },
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, #1976d2, #42a5f5)",
          },
        }}
      >
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} alignItems="center">
            <UploadFileIcon color="primary" sx={{ fontSize: 36 }} />
            <Typography variant="h5" fontWeight={800} color="primary.dark">
              Upload Document
            </Typography>
          </Stack>

          <Divider sx={{ borderColor: "primary.light", borderWidth: 2 }} />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            alignItems="center"
          >
            <Button
              component="label"
              variant="outlined"
              startIcon={<UploadFileIcon />}
              fullWidth
              sx={{
                py: 2,
                borderRadius: 3,
                borderColor: "primary.main",
                color: "primary.main",
                fontWeight: 600,
                "&:hover": {
                  borderColor: "primary.dark",
                  backgroundColor: "primary.light",
                  boxShadow: 3,
                },
                transition: "all 0.3s ease-in-out",
              }}
            >
              Choose File
              <input
                hidden
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </Button>

            <Button
              variant="contained"
              onClick={handleUpload}
              disabled={!file || actionLoading}
              sx={{
                py: 2,
                fontWeight: 700,
                borderRadius: 4,
                backgroundColor: "primary.main",
                fontSize: "1rem",
                boxShadow: 3,
                "&:hover": {
                  backgroundColor: "primary.dark",
                  transform: "scale(1.03)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                },
                "&:disabled": { opacity: 0.6 },
                transition: "all 0.3s ease-in-out",
              }}
            >
              {actionLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Upload"
              )}
            </Button>
          </Stack>

          {file && (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ textAlign: "center", fontWeight: 500 }}
            >
              Selected: {file.name}
            </Typography>
          )}
        </Stack>
      </Paper>

      <Paper
        elevation={10}
        sx={{
          borderRadius: 5,
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          transition: "transform 0.2s",
          "&:hover": { transform: "translateY(-4px)" },
          background: "linear-gradient(135deg, #ffffff 0%, #fafafa 100%)",
        }}
      >
        
        {loading ? (
          <Box sx={{ p: 3 }}>
            <Stack spacing={3}>
              {skeletonRows.map((row) => (
                <Stack
                  key={row.id}
                  direction="row"
                  spacing={3}
                  alignItems="center"
                  sx={{ py: 2 }}
                >
                  <Skeleton variant="text" width={50} />
                  {row.fileName}
                  {row.actions}
                </Stack>
              ))}
            </Stack>
          </Box>
        ) : (
          <Box sx={{ height: 500, width: '100%' }}>
            <DataGrid
              rows={rows}
              columns={columns}
              pageSizeOptions={[5, 10, 25]}
              disableRowSelectionOnClick
              initialState={{
                pagination: {
                  paginationModel: { pageSize: 5, page: 0 },
                },
              }}
              sx={{
                border: "none",
                // ✅ HEADER FIX - These 4 selectors target ALL header elements
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: "#1976d2 !important",
                  color: "#fff !important",
                  fontWeight: "800 !important",
                  fontSize: "1rem !important",
                  textTransform: "uppercase !important",
                  letterSpacing: "0.5px !important",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  zIndex: 1000,
                },
                '& .MuiDataGrid-columnHeader': {
                  color: "#fff !important",
                  backgroundColor: "#1976d2 !important",
                },
                '& .MuiDataGrid-columnHeaderTitle': {
                  color: "#fff !important",
                  fontWeight: "800 !important",
                  fontSize: "1rem !important",
                  whiteSpace: "normal !important",
                  lineHeight: "1.2 !important",
                },
                '& .MuiDataGrid-columnHeaderTitleContainer': {
                  color: "#fff",
                  opacity: 1,
                },
                "& .MuiDataGrid-row:hover": {
                  backgroundColor: "action.hover",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid rgba(224, 224, 224, 0.5)",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                },
                "& .MuiDataGrid-footerContainer": {
                  backgroundColor: "#f5f5f5",
                  borderTop: "1px solid rgba(224, 224, 224, 0.5)",
                },
              }}
            />
          </Box>
        )}
      </Paper>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle sx={{ fontWeight: 700 }}>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete{" "}
            <strong>{selectedDoc?.fileName}</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} sx={{ fontWeight: 600 }}>Cancel</Button>
          <Button
            color="error"
            onClick={handleConfirmDelete}
            disabled={actionLoading}
            sx={{ fontWeight: 600 }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        onClose={() => {
          setSnackbarOpen(false);
          setError(null);
          setSuccessMessage(null);
        }}
      >
        {error ? (
          <Alert severity="error" icon={<ErrorIcon />}>
            {error}
          </Alert>
        ) : (
          <Alert severity="success">{successMessage}</Alert>
        )}
      </Snackbar>
    </Box>
  );
}
