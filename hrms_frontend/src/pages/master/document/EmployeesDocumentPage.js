import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Button, Paper, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import DocumentList from "./DocumentList";
import UploadDocumentDialog from "./UploadDocumentDialog";

import {
  getDocumentsByEmployee
} from "../../../api/documentApi";

export default function EmployeesDocumentPage() {
  const { employeeId } = useParams();
  const [documents, setDocuments] = useState([]);
  const [openUpload, setOpenUpload] = useState(false);

  const loadDocuments = async () => {
    const res = await getDocumentsByEmployee(employeeId);
    setDocuments(res.data);
  };

  useEffect(() => {
    loadDocuments();
  }, [employeeId]);

  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight={600}>
          Employee Documents
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenUpload(true)}
        >
          Upload Document
        </Button>
      </Stack>

      <Paper elevation={3}>
        <DocumentList documents={documents} />
      </Paper>

      <UploadDocumentDialog
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        employeeId={employeeId}
        onSuccess={loadDocuments}
      />
    </Box>
  );
}