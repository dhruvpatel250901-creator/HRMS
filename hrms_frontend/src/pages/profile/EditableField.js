import {
  Box,
  TextField,
  IconButton,
  CircularProgress,
  InputAdornment,
  Fade,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";

const EditableField = ({
  label,
  value,
  disabled = false,
  onSave,
  type = "text",
  icon,
  placeholder = "",
}) => {
  const [editing, setEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleSave = async () => {
    if (disabled || localValue === value) {
      setEditing(false);
      return;
    }

    try {
      setSaving(true);
      await onSave(localValue);
    } finally {
      setSaving(false);
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setLocalValue(value);
    setEditing(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          "& .edit-icon": { opacity: 1, visibility: "visible" },
        },
      }}
    >
      <TextField
        label={label}
        value={localValue || ""}
        type={type}
        size="small"
        fullWidth
        disabled={!editing || disabled}
        placeholder={placeholder}
        onChange={(e) => setLocalValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSave();
          if (e.key === "Escape") handleCancel();
        }}
        InputProps={{
          startAdornment: icon ? (
            <InputAdornment position="start">
              {icon}
            </InputAdornment>
          ) : null,
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            transition: "all 0.3s ease-in-out",
            "&:hover fieldset": {
              borderColor: editing ? "primary.main" : "text.secondary",
            },
            "&.Mui-focused fieldset": {
              borderColor: "primary.main",
              borderWidth: 2,
            },
          },
          "& .MuiInputLabel-root": {
            "&.Mui-focused": {
              color: "primary.main",
              fontWeight: 600,
            },
          },
        }}
      />

      {!disabled && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {saving ? (
            <CircularProgress size={24} sx={{ color: "primary.main" }} />
          ) : editing ? (
            <Fade in={true} timeout={300}>
              <Box sx={{ display: "flex", gap: 0.5 }}>
                <IconButton
                  size="small"
                  onClick={handleSave}
                  sx={{
                    color: "success.main",
                    "&:hover": {
                      backgroundColor: "success.light",
                      transform: "scale(1.1)",
                    },
                    transition: "all 0.2s ease-in-out",
                  }}
                >
                  <CheckIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={handleCancel}
                  sx={{
                    color: "error.main",
                    "&:hover": {
                      backgroundColor: "error.light",
                      transform: "scale(1.1)",
                    },
                    transition: "all 0.2s ease-in-out",
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
            </Fade>
          ) : (
            <IconButton
              size="small"
              className="edit-icon"
              onClick={() => setEditing(true)}
              sx={{
                opacity: 0,
                visibility: "hidden",
                color: "text.secondary",
                "&:hover": {
                  color: "primary.main",
                  transform: "scale(1.1)",
                },
                transition: "all 0.2s ease-in-out",
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      )}
    </Box>
  );
};

export default EditableField;