import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import {
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Event as EventIcon,
  Message as MessageIcon,
} from '@mui/icons-material';

const Dashboard = () => {
  // Sample data - replace with actual data from your backend
  const stats = [
    { title: 'Student Attendance', value: '95%', icon: <SchoolIcon />, color: '#1976d2' },
    { title: 'Active Grievances', value: '3', icon: <AssignmentIcon />, color: '#f44336' },
    { title: 'Resolved Issues', value: '12', icon: <CheckCircleIcon />, color: '#4caf50' },
    { title: 'Pending Feedback', value: '2', icon: <WarningIcon />, color: '#ff9800' },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'grievance',
      title: 'New Grievance Submitted',
      description: 'Regarding classroom facilities',
      time: '2 hours ago',
      icon: <AssignmentIcon />,
    },
    {
      id: 2,
      type: 'feedback',
      title: 'Feedback Response',
      description: 'Received response from school administration',
      time: '1 day ago',
      icon: <MessageIcon />,
    },
    {
      id: 3,
      type: 'event',
      title: 'Parent-Teacher Meeting',
      description: 'Scheduled for next week',
      time: '2 days ago',
      icon: <EventIcon />,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Parent Dashboard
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
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Student Progress
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  Academic Performance
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                  85%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={85} color="success" sx={{ height: 8, borderRadius: 4 }} />
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, mt: 2 }}>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  Attendance
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                  95%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={95} color="primary" sx={{ height: 8, borderRadius: 4 }} />
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, mt: 2 }}>
                <Typography variant="body2" sx={{ flex: 1 }}>
                  Participation
                </Typography>
                <Typography variant="body2" sx={{ mr: 1 }}>
                  75%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={75} color="warning" sx={{ height: 8, borderRadius: 4 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Recent Activities
            </Typography>
            <List>
              {recentActivities.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  <ListItem alignItems="flex-start">
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {activity.icon}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={activity.title}
                      secondary={
                        <>
                          <Typography
                            component="span"
                            variant="body2"
                            color="text.primary"
                          >
                            {activity.description}
                          </Typography>
                          <br />
                          {activity.time}
                        </>
                      }
                    />
                  </ListItem>
                  {index < recentActivities.length - 1 && <Divider variant="inset" component="li" />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard; 