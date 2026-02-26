import React from "react";
import { Box, CircularProgress } from "@mui/material";

export default function Loader({ open = false, text = "Loading..." }) {
  if (!open) return null;

  return (
    <Box
      sx={{
        width: "100%",
        py: 6,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 1,
      }}
    >
      <CircularProgress />
      <Box sx={{ fontSize: 13, color: "text.secondary", fontWeight: 700 }}>
        {text}
      </Box>
    </Box>
  );
}
    