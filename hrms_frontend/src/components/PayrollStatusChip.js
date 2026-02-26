import { Chip } from "@mui/material";

const PayrollStatusChip = ({ status, frozen }) => {
  if (frozen) return <Chip label="FROZEN" color="error" size="small" />;
  if (status === 2) return <Chip label="FINALIZED" color="success" size="small" />;
  return <Chip label="DRAFT" color="warning" size="small" />;
};

export default PayrollStatusChip;
