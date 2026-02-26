import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Skeleton,
  Snackbar,
  Alert as MuiAlert,
  useTheme,
  useMediaQuery,
  Fade,
  Card,
  CardContent,
  alpha,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DescriptionIcon from "@mui/icons-material/Description";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import ImageIcon from "@mui/icons-material/Image";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import VisibilityIcon from "@mui/icons-material/Visibility";


import {
  getDocuments,
  viewDocument,    
  deleteDocument,
} from "../../../api/documentApi";

import UploadDocumentDialog from "./UploadDocumentDialog";

const FileTypeIcon = ({ type }) => {
  if (!type) return <InsertDriveFileIcon color="action" />;
  const lower = type.toLowerCase();
  if (lower.includes("pdf")) return <PictureAsPdfIcon color="error" />;
  if (
    lower.includes("image") ||
    lower.includes("jpg") ||
    lower.includes("png") ||
    lower.includes("jpeg")
  )
    return <ImageIcon color="secondary" />;
  if (lower.includes("doc") || lower.includes("word"))
    return <DescriptionIcon color="info" />;
  return <InsertDriveFileIcon color="action" />;
};

export default function DocumentList() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [documents, setDocuments] = useState([]);
  const [filteredDocs, setFilteredDocs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openUpload, setOpenUpload] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnack({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  useEffect(() => {
    loadDocuments();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const query = searchQuery.toLowerCase();
    const filtered = documents.filter(
      (doc) =>
        doc.name.toLowerCase().includes(query) ||
        doc.type.toLowerCase().includes(query) ||
        doc.uploadedBy.toLowerCase().includes(query),
    );
    setFilteredDocs(filtered);
  }, [searchQuery, documents]);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      const res = await getDocuments();
      const data = (res.data || []).map((d) => ({
        id: d.id,
        name: d.fileName,
        type: d.documentType || "File",
        uploadedBy: d.uploadedBy || "System",
        uploadedAt: new Date(d.createdAt).toLocaleDateString(),
      }));
      setDocuments(data);
      setFilteredDocs(data);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load documents", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (id) => {
    try {
      const res = await viewDocument(id);

      const blob = new Blob([res.data], {
        type: res.headers["content-type"],
      });

      const fileURL = window.URL.createObjectURL(blob);

      window.open(fileURL, "_blank");
    } catch (err) {
      console.error(err);
      showSnack("Failed to open document", "error");
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setOpenConfirm(true);
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteDocument(deleteId);
      showSnack("Document deleted successfully");
      setOpenConfirm(false);
      setDeleteId(null);
      loadDocuments();
    } catch (err) {
      console.error(err);
      showSnack("Failed to delete document", "error");
    } finally {
      setLoading(false);
    }
  };

  // Initial Loading Skeleton
  if (loading && documents.length === 0) {
    return (
      <Box
        sx={{
          p: { xs: 2, md: 4 },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Skeleton
          variant="rectangular"
          height={180}
          sx={{ borderRadius: 4, mb: 4 }}
        />
        <Stack spacing={2}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              height={90}
              sx={{ borderRadius: 3 }}
            />
          ))}
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: 4,
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Header Section - Gradient & Modern */}
      <Fade in={true} timeout={600}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: { xs: 2, md: 4 },
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative Background Elements */}
          <Box
            sx={{
              position: "absolute",
              right: -50,
              top: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.05,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: "30%",
              bottom: -30,
              width: 100,
              height: 100,
              borderRadius: "50%",
              bgcolor: "white",
              opacity: 0.05,
            }}
          />

          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={3}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                display: "flex",
              }}
            >
              <DescriptionIcon sx={{ fontSize: 40 }} />
            </Box>

            <Box flex={1}>
              <Typography
                variant="h3"
                fontWeight={800}
                fontSize={{ xs: "1.8rem", md: "2.5rem" }}
              >
                Documents
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
                Manage and organize company files.
              </Typography>
              <Chip
                icon={
                  <PersonSearchOutlinedIcon
                    sx={{ color: "white !important" }}
                  />
                }
                label={`${documents.length} Total Documents`}
                sx={{
                  mt: 2,
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 600,
                  backdropFilter: "blur(5px)",
                }}
              />
            </Box>

            <Stack
              direction="row"
              spacing={2}
              sx={{ width: { xs: "100%", md: "auto" } }}
            >
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={loadDocuments}
                  sx={{
                    bgcolor: "white",
                    color: theme.palette.primary.main,
                    "&:hover": {
                      bgcolor: "grey.100",
                      transform: "rotate(180deg)",
                    },
                    transition: "all 0.5s ease",
                    borderRadius: 2,
                    p: 1.5,
                  }}
                >
                  <RefreshIcon />
                </IconButton>
              </Tooltip>

              <Button
                variant="contained"
                startIcon={<UploadFileIcon />}
                onClick={() => setOpenUpload(true)}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1.5,
                  bgcolor: "white",
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                  "&:hover": {
                    bgcolor: "grey.100",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                {isMobile ? "Add" : "Upload File"}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Fade>

      {/* Search Bar */}
      <Fade in={true} timeout={800}>
        <Box mb={3} maxWidth="lg" mx="auto">
          <TextField
            fullWidth
            placeholder="Search documents by name, type or uploader..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonSearchOutlinedIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              maxWidth: 600,
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                bgcolor: "background.paper",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
              },
            }}
          />
        </Box>
      </Fade>

      {/* Content Section */}
      <Box maxWidth="lg" mx="auto">
        {/* Empty State */}
        {!loading && filteredDocs.length === 0 ? (
          <Fade in={true}>
            <Paper
              sx={{
                p: 8,
                borderRadius: 4,
                textAlign: "center",
                bgcolor: "transparent",
                border: `2px dashed ${theme.palette.divider}`,
              }}
            >
              <Box
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 3,
                }}
              >
                <FolderOpenIcon sx={{ fontSize: 50, color: "primary.main" }} />
              </Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                No Documents Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
              >
                {searchQuery
                  ? "No documents match your search criteria."
                  : "Start by uploading your first document."}
              </Typography>
              {!searchQuery && (
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<UploadFileIcon />}
                  onClick={() => setOpenUpload(true)}
                  sx={{ borderRadius: 2 }}
                >
                  Upload First Document
                </Button>
              )}
            </Paper>
          </Fade>
        ) : (
          /* Card List */
          <Stack spacing={2}>
            {filteredDocs.map((doc, index) => (
              <Fade in={true} key={doc.id} timeout={300 + index * 100}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: theme.shadows[4],
                      borderColor: theme.palette.primary.light,
                    },
                  }}
                >
                  <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center" gap={3}>
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: "primary.main",
                            fontSize: 24,
                            fontWeight: 700,
                          }}
                        >
                          <FileTypeIcon type={doc.type} />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            noWrap
                            sx={{ maxWidth: 300 }}
                          >
                            {doc.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {doc.uploadedBy} • {doc.uploadedAt}
                          </Typography>
                          <Chip
                            label={doc.type}
                            size="small"
                            sx={{
                              mt: 0.5,
                              height: 22,
                              fontSize: "0.75rem",
                              bgcolor: alpha(theme.palette.secondary.main, 0.1),
                              color: "secondary.main",
                            }}
                          />
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1}>
                        <Tooltip title="View">
                          <IconButton
                            color="primary"
                            onClick={() => handleView(doc.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(
                                  theme.palette.primary.main,
                                  0.15,
                                ),
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              borderRadius: 2,
                              p: 1.5,
                            }}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => confirmDelete(doc.id)}
                            sx={{
                              bgcolor: alpha(theme.palette.error.main, 0.05),
                              "&:hover": {
                                bgcolor: alpha(theme.palette.error.main, 0.15),
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease",
                              borderRadius: 2,
                              p: 1.5,
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}
          </Stack>
        )}
      </Box>

      {/* Upload Document Dialog */}
      <UploadDocumentDialog
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        onSuccess={() => {
          showSnack("Document uploaded successfully");
          loadDocuments();
        }}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={openConfirm}
        onClose={() => setOpenConfirm(false)}
        PaperProps={{
          sx: {
            borderRadius: 4,
            p: 2,
            width: 400,
          },
        }}
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: 700, pt: 3 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.error.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <DeleteIcon sx={{ fontSize: 30, color: "error.main" }} />
          </Box>
          Delete Document?
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", pb: 1 }}>
          <Typography color="text.secondary">
            Are you sure you want to delete this document? This action cannot be
            undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3, gap: 1 }}>
          <Button
            onClick={() => setOpenConfirm(false)}
            variant="outlined"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            variant="contained"
            color="error"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notifications */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
          sx={{ width: "100%", borderRadius: 2, boxShadow: 6, fontWeight: 600 }}
        >
          {snack.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}
