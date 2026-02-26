import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
  Button,
  CircularProgress,
  Avatar,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StarIcon from "@mui/icons-material/Star";
import PersonIcon from "@mui/icons-material/Person";

import { getReview } from "../../../../api/performanceReviewApi";

const statusChip = (status) =>
  status === 1 ? (
    <Chip label="Finalized" color="success" />
  ) : (
    <Chip label="Draft" color="warning" />
  );

const ratingChip = (rating) => {
  if (!rating) return <Chip label="—" />;

  const map = {
    Outstanding: "success",
    "Exceeds Expectations": "primary",
    "Meets Expectations": "warning",
    "Needs Improvement": "error",
  };

  return (
    <Chip
      icon={<StarIcon />}
      label={rating}
      color={map[rating] || "default"}
    />
  );
};

const scoreColor = (score) => {
  if (score >= 75) return "success.main";
  if (score >= 60) return "warning.main";
  return "error.main";
};

const PerformanceReviewView = () => {
  const { employeeId, year, month } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReview(employeeId, year, month)
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
      // eslint-disable-next-line
  }, []);

  if (loading) {
    return (
      <Box p={6} display="flex" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  }

  if (!data) return null;

  return (
    <Box p={3}>
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
        >
          Back
        </Button>

        <Typography variant="h5" fontWeight={700}>
          Performance Review
        </Typography>
      </Stack>

      <Card elevation={3} sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: "primary.main" }}>
                  <PersonIcon />
                </Avatar>

                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Employee
                  </Typography>
                  <Typography variant="h6" fontWeight={600}>
                    {data.employeeName}
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            <Grid item xs={12} md={2}>
              <Typography variant="subtitle2" color="text.secondary">
                Period
              </Typography>
              <Typography variant="h6">
                {month}/{year}
              </Typography>
            </Grid>

            <Grid item xs={12} md={2}>
              <Typography variant="subtitle2" color="text.secondary">
                Score
              </Typography>
              <Typography
                variant="h4"
                fontWeight={800}
                color={scoreColor(data.totalScore)}
              >
                {data.totalScore}
              </Typography>
            </Grid>

            <Grid item xs={12} md={2}>
              <Typography variant="subtitle2" color="text.secondary">
                Rating
              </Typography>
              {ratingChip(data.rating)}
            </Grid>

            <Grid item xs={12} md={2}>
              <Typography variant="subtitle2" color="text.secondary">
                Status
              </Typography>
              {statusChip(data.status)}
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card elevation={2}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600}>
            Manager Remarks
          </Typography>

          <Divider sx={{ my: 1.5 }} />

          <Typography color="text.secondary">
            {data.remarks || "No remarks provided for this review."}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PerformanceReviewView;
