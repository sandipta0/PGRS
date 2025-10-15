import React from 'react';
import { ListItem, ListItemIcon, ListItemText, ListItemButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const SideNavItem = ({ icon, text, path, isActive }) => {
  const navigate = useNavigate();

  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={() => navigate(path)}
        sx={{
          borderRadius: 1,
          backgroundColor: isActive ? 'rgba(25, 118, 210, 0.08)' : 'transparent',
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.04)',
          },
        }}
      >
        <ListItemIcon sx={{ minWidth: 40, color: isActive ? 'primary.main' : 'inherit' }}>
          {icon}
        </ListItemIcon>
        <ListItemText 
          primary={text} 
          sx={{ 
            color: isActive ? 'primary.main' : 'inherit',
            '& .MuiTypography-root': {
              fontWeight: isActive ? 600 : 400,
            }
          }} 
        />
      </ListItemButton>
    </ListItem>
  );
};

export default SideNavItem; 