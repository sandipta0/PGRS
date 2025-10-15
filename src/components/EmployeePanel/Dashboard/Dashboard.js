import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Avatar,
  IconButton,
  LinearProgress,
} from '@mui/material';
import {
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

const Dashboard = () => {
  // Sample data - replace with actual data from your backend
  const stats = [
    { title: 'Total Students', value: '1,234', icon: <PeopleIcon />, color: '#1976d2' },
    { title: 'Active Complaints', value: '45', icon: <AssignmentIcon />, color: '#f44336' },
    { title: 'Resolved Complaints', value: '120', icon: <CheckCircleIcon />, color: '#4caf50' },
    { title: 'Pending Complaints', value: '15', icon: <WarningIcon />, color: '#ff9800' },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}33 100%)`,
                color: 'white',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      mr: 2,
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                  <Typography variant="h6" component="div">
                    {stat.title}
                  </Typography>
                </Box>
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Complaints
            </Typography>
            {/* Add your recent complaints list or chart here */}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Complaint Status
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  Resolved
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                  75%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={75} color="success" sx={{ height: 8, borderRadius: 4 }} />
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, mt: 2 }}>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  In Progress
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                  20%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={20} color="warning" sx={{ height: 8, borderRadius: 4 }} />
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, mt: 2 }}>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  Pending
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                  5%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={5} color="error" sx={{ height: 8, borderRadius: 4 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard; 