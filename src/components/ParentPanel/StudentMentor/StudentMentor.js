import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import {
  School as SchoolIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';

const StudentMentor = () => {
  const [open, setOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);

  const handleClickOpen = (mentor) => {
    setSelectedMentor(mentor);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedMentor(null);
  };

  // Sample data - replace with actual data from your backend
  const mentors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'Academic Advisor',
      department: 'Science',
      email: 'sarah.johnson@school.edu',
      phone: '+1 234 567 8901',
      availability: 'Mon-Fri, 9:00 AM - 5:00 PM',
      image: '/path/to/image1.jpg',
    },
    {
      id: 2,
      name: 'Prof. Michael Chen',
      role: 'Career Counselor',
      department: 'Career Services',
      email: 'michael.chen@school.edu',
      phone: '+1 234 567 8902',
      availability: 'Mon-Wed, 10:00 AM - 4:00 PM',
      image: '/path/to/image2.jpg',
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Student Mentors
      </Typography>

      <Grid container spacing={3}>
        {mentors.map((mentor) => (
          <Grid item xs={12} md={6} key={mentor.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    src={mentor.image}
                    sx={{ width: 64, height: 64, mr: 2 }}
                  >
                    <SchoolIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="div">
                      {mentor.name}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                      {mentor.role}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {mentor.department}
                    </Typography>
                  </Box>
                </Box>

                <List>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar>
                        <EmailIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="Email" secondary={mentor.email} />
                  </ListItem>
                  <Divider variant="inset" component="li" />
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar>
                        <PhoneIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="Phone" secondary={mentor.phone} />
                  </ListItem>
                  <Divider variant="inset" component="li" />
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar>
                        <ScheduleIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="Availability" secondary={mentor.availability} />
                  </ListItem>
                </List>

                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant="contained"
                    onClick={() => handleClickOpen(mentor)}
                    sx={{
                      background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                      boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
                    }}
                  >
                    Schedule Meeting
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Schedule Meeting with {selectedMentor?.name}</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Subject"
                  variant="outlined"
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  variant="outlined"
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Time"
                  type="time"
                  variant="outlined"
                  required
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Additional Notes"
                  multiline
                  rows={4}
                  variant="outlined"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleClose} variant="contained" color="primary">
            Schedule
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StudentMentor; 