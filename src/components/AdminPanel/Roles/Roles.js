import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Menu,
  MenuItem,
  FormControlLabel,
  Checkbox,
  FormGroup,
} from '@mui/material';
import { Add as AddIcon, MoreVert as MoreVertIcon } from '@mui/icons-material';

const Roles = () => {
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: {
      dashboard: false,
      students: false,
      employees: false,
      departments: false,
      roles: false,
      complaints: false,
    },
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setFormData({
      name: '',
      description: '',
      permissions: {
        dashboard: false,
        students: false,
        employees: false,
        departments: false,
        roles: false,
        complaints: false,
      },
    });
  };

  const handleMenuClick = (event, role) => {
    setAnchorEl(event.currentTarget);
    setSelectedRole(role);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRole(null);
  };

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    if (name.startsWith('permission-')) {
      const permissionName = name.replace('permission-', '');
      setFormData((prev) => ({
        ...prev,
        permissions: {
          ...prev.permissions,
          [permissionName]: checked,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    handleClose();
  };

  // Sample data - replace with actual data from your backend
  const roles = [
    { id: 1, name: 'Admin', description: 'Full access to all features', permissions: ['dashboard', 'students', 'employees', 'departments', 'roles', 'complaints'] },
    { id: 2, name: 'Manager', description: 'Limited access to features', permissions: ['dashboard', 'students', 'employees'] },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Roles & Permissions
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleClickOpen}
          sx={{
            background: 'linear-gradient(135deg, #4285F4 0%, #34A853 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #3367d6 0%, #2d9246 100%)',
            },
          }}
        >
          Add Role
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Role Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Permissions</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {roles.map((role) => (
              <TableRow key={role.id}>
                <TableCell>{role.name}</TableCell>
                <TableCell>{role.description}</TableCell>
                <TableCell>{role.permissions.join(', ')}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={(e) => handleMenuClick(e, role)}>
                    <MoreVertIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>Edit</MenuItem>
        <MenuItem onClick={handleMenuClose}>View Details</MenuItem>
        <MenuItem onClick={handleMenuClose}>Delete</MenuItem>
      </Menu>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Role</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Role Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  multiline
                  rows={2}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Permissions
                </Typography>
                <FormGroup>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="permission-dashboard"
                        checked={formData.permissions.dashboard}
                        onChange={handleChange}
                      />
                    }
                    label="Dashboard Access"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="permission-students"
                        checked={formData.permissions.students}
                        onChange={handleChange}
                      />
                    }
                    label="Students Management"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="permission-employees"
                        checked={formData.permissions.employees}
                        onChange={handleChange}
                      />
                    }
                    label="Employees Management"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="permission-departments"
                        checked={formData.permissions.departments}
                        onChange={handleChange}
                      />
                    }
                    label="Departments Management"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="permission-roles"
                        checked={formData.permissions.roles}
                        onChange={handleChange}
                      />
                    }
                    label="Roles Management"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="permission-complaints"
                        checked={formData.permissions.complaints}
                        onChange={handleChange}
                      />
                    }
                    label="Complaints Management"
                  />
                </FormGroup>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">
              Add Role
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Roles; 