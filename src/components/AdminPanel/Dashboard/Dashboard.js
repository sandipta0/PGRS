import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardHeader,
  IconButton,
} from '@mui/material';
import {
  People as PeopleIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Mail as MailIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

const Dashboard = () => {
  const stats = [
    { title: 'Total Students', value: '1,234', icon: <SchoolIcon />, color: '#2196F3' },
    { title: 'Total Employees', value: '456', icon: <WorkIcon />, color: '#4CAF50' },
    { title: 'Total Departments', value: '8', icon: <PeopleIcon />, color: '#FF9800' },
    { title: 'Pending Complaints', value: '23', icon: <MailIcon />, color: '#F44336' },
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
                background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}99 100%)`,
                color: 'white',
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <IconButton sx={{ color: 'white', mr: 1 }}>
                    {stat.icon}
                  </IconButton>
                  <Typography variant="h6" component="h2">
                    {stat.title}
                  </Typography>
                </Box>
                <Typography variant="h4" component="p">
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <CardHeader
              title="Recent Activities"
              action={
                <IconButton>
                  <TrendingUpIcon />
                </IconButton>
              }
            />
            {/* Add recent activities list here */}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <CardHeader
              title="Quick Actions"
              action={
                <IconButton>
                  <TrendingUpIcon />
                </IconButton>
              }
            />
            {/* Add quick actions here */}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard; 