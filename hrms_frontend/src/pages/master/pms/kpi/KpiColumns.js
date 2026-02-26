import { Chip, IconButton, Stack, Tooltip, Typography, Box, alpha, useTheme } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

export const useKpiColumns = ({ onEdit, onToggle }) => {
  const theme = useTheme();
  
  return [
    {
      field: "name",
      headerName: "KPI Name",
      flex: 1,
      minWidth: 150,
      renderCell: (params) => (
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography fontWeight={800} color="primary.main" fontSize="0.9rem">
              {params.value?.charAt(0).toUpperCase() || "K"}
            </Typography>
          </Box>
          <Typography fontWeight={600} noWrap sx={{ maxWidth: 180 }}>
            {params.value}
          </Typography>
        </Stack>
      ),
    },
    {
      field: "weightage",
      headerName: "Weightage",
      width: 130,
      renderCell: (params) => (
        <Stack direction="row" spacing={1} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 6,
              borderRadius: 3,
              bgcolor: alpha(theme.palette.primary.main, 0.2),
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                width: `${params.value}%`,
                height: '100%',
                borderRadius: 3,
                background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
              }}
            />
          </Box>
          <Typography fontWeight={700} color="primary.main">
            {params.value}%
          </Typography>
        </Stack>
      ),
    },
    {
      field: "isActive",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          icon={params.value ? <CheckCircleIcon /> : <CancelIcon />}
          label={params.value ? "Active" : "Inactive"}
          size="small"
          sx={{
            fontWeight: 700,
            borderRadius: 2,
            py: 2,
            bgcolor: params.value 
              ? alpha(theme.palette.success.main, 0.1) 
              : alpha(theme.palette.error.main, 0.1),
            color: params.value 
              ? theme.palette.success.main 
              : theme.palette.error.main,
            border: `1px solid ${
              params.value 
                ? alpha(theme.palette.success.main, 0.3) 
                : alpha(theme.palette.error.main, 0.3)
            }`,
            "& .MuiChip-icon": {
              color: params.value 
                ? theme.palette.success.main 
                : theme.palette.error.main,
            },
          }}
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          <Tooltip title="Edit KPI">
            <IconButton
              size="small"
              onClick={() => onEdit(params.row.id)}
              sx={{
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                color: theme.palette.primary.main,
                borderRadius: 2,
                "&:hover": { 
                  bgcolor: theme.palette.primary.main, 
                  color: "white",
                  transform: "scale(1.1)",
                  boxShadow: "0 4px 12px rgba(25, 118, 210, 0.4)"
                },
                transition: "all 0.2s ease",
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title={params.row.isActive ? "Deactivate KPI" : "Activate KPI"}>
            <IconButton
              size="small"
              onClick={() => onToggle(params.row.id)}
              sx={{
                bgcolor: params.row.isActive 
                  ? alpha(theme.palette.warning.main, 0.1) 
                  : alpha(theme.palette.success.main, 0.1),
                color: params.row.isActive 
                  ? theme.palette.warning.main 
                  : theme.palette.success.main,
                borderRadius: 2,
                "&:hover": { 
                  bgcolor: params.row.isActive 
                    ? theme.palette.warning.main 
                    : theme.palette.success.main, 
                  color: "white",
                  transform: "scale(1.1)",
                  boxShadow: params.row.isActive 
                    ? "0 4px 12px rgba(255, 152, 0, 0.4)"
                    : "0 4px 12px rgba(56, 142, 60, 0.4)"
                },
                transition: "all 0.2s ease",
              }}
            >
              <BlockIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];
};
