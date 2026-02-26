import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
  CircularProgress,
  Typography,
  Box,
  Snackbar,
  Alert as MuiAlert,
  IconButton,
  useTheme,
  alpha,
  Fade,
  MenuItem
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

import { uploadDocument } from "../../../api/documentApi";

const DOCUMENT_TYPES = [
  { label: "Aadhaar Card", value: "AadhaarCard" },
  { label: "PAN Card", value: "PanCard" },
  { label: "Resume", value: "Resume" },
  { label: "Offer Letter", value: "OfferLetter" },
  { label: "Experience Letter" , value:"ExperienceLetter"},
  { label:"Education Certificate", value:"EducationCertificate" },
  { label: "Passport", value: "Passport" },
  { label: "Other", value: "Other" },
];

const UploadDocumentDialog = ({ open, onClose, onSuccess }) => {
  const theme = useTheme();
  const [file, setFile] = useState(null);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnack = (msg, sev = "success") =>
    setSnack({ open: true, message: msg, severity: sev });

  const closeSnack = () => setSnack((p) => ({ ...p, open: false }));

  useEffect(() => {
    if (open) {
      setFile(null);
      setType("");
      setErrors({});
    }
  }, [open]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    if (errors.file) {
      setErrors((p) => ({ ...p, file: "" }));
    }
  };

  const handleTypeChange = (e) => {
    setType(e.target.value);
    if (errors.type) {
      setErrors((p) => ({ ...p, type: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!type.trim()) newErrors.type = "Document Type is required.";
    if (!file) newErrors.file = "Please select a file to upload.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    setConfirmOpen(true);
  };

  const confirmSubmit = async () => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("documentType", type);

    try {
      setLoading(true);
      await uploadDocument(formData);
      showSnack("Document uploaded successfully");
      onSuccess();
      onClose();
    } catch (err) {
      showSnack(
        err?.response?.data?.message || "Failed to upload document",
        "error",
      );
    } finally {
      setLoading(false);
      setConfirmOpen(false);
    }
  };

  return (
    <>
      {/* Main Upload Dialog */}
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: "hidden",
          },
        }}
      >
        {/* Header - Gradient */}
        <DialogTitle
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            fontWeight: 800,
            fontSize: "1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 2.5,
          }}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <CloudUploadIcon />
            Upload Document
          </Box>
          <IconButton
            onClick={onClose}
            sx={{
              color: "white",
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 4 }}>
          <Stack spacing={3}>
            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                mb={1}
              >
                Document Type
              </Typography>
              <TextField
                select
                label="Document Type"
                value={type}
                onChange={handleTypeChange}
                fullWidth
                error={!!errors.type}
                helperText={errors.type}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: theme.palette.primary.main,
                    },
                  },
                }}
              >
                {DOCUMENT_TYPES.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Box>

            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                color="text.secondary"
                mb={1}
              >
                Select File
              </Typography>
              <Box
                sx={{
                  border: `2px dashed ${errors.file ? theme.palette.error.main : theme.palette.divider}`,
                  borderRadius: 3,
                  p: 4,
                  textAlign: "center",
                  backgroundColor: errors.file
                    ? alpha(theme.palette.error.main, 0.05)
                    : alpha(theme.palette.primary.main, 0.02),
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                  },
                }}
              >
                <input
                  hidden
                  type="file"
                  id="file-upload"
                  onChange={handleFileChange}
                />
                <label htmlFor="file-upload">
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <CloudUploadIcon
                        sx={{ fontSize: 30, color: "primary.main" }}
                      />
                    </Box>
                    <Typography
                      variant="body1"
                      fontWeight={600}
                      color="primary.main"
                    >
                      Click to upload a file
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      PDF, DOC, JPG, PNG (max 10MB)
                    </Typography>
                  </Box>
                </label>
              </Box>
              {errors.file && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ mt: 1, display: "block" }}
                >
                  {errors.file}
                </Typography>
              )}
            </Box>

            {file && (
              <Fade in={true}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.success.main, 0.1),
                    border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <CheckCircleIcon sx={{ color: "success.main" }} />
                  <Box flex={1}>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {file.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {(file.size / 1024).toFixed(2)} KB
                    </Typography>
                  </Box>
                </Box>
              </Fade>
            )}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 4, pb: 4 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            disabled={loading}
            sx={{
              borderRadius: 2,
              px: 3,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!file || !type || loading}
            startIcon={
              loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <CloudUploadIcon />
              )
            }
            sx={{
              borderRadius: 2,
              px: 3,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
            }}
          >
            {loading ? "Uploading..." : "Upload Document"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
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
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <InsertDriveFileIcon sx={{ fontSize: 30, color: "primary.main" }} />
          </Box>
          Confirm Upload
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center", pb: 1 }}>
          <Typography color="text.secondary">
            Are you sure you want to upload <strong>{file?.name}</strong> as{" "}
            <strong>{type}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3, gap: 1 }}>
          <Button
            onClick={() => setConfirmOpen(false)}
            variant="outlined"
            sx={{ borderRadius: 2, px: 3, textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmSubmit}
            variant="contained"
            sx={{ borderRadius: 2, px: 3, textTransform: "none" }}
          >
            Confirm Upload
          </Button>
        </DialogActions>
      </Dialog>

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
    </>
  );
};

export default UploadDocumentDialog;
