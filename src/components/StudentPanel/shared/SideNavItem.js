import React from 'react';
import {
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const SideNavItem = ({ icon, text, path, isActive }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    navigate(path);
  };

  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={handleClick}
        selected={location.pathname === path}
        sx={{
          borderRadius: '8px',
          mb: 1,
          '&.Mui-selected': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.12)',
            },
          },
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: '40px',
            color: location.pathname === path ? 'primary.main' : 'inherit',
          }}
        >
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={text}
          sx={{
            '& .MuiTypography-root': {
              fontWeight: location.pathname === path ? 600 : 400,
            },
          }}
        />
      </ListItemButton>
    </ListItem>
  );
};

export default SideNavItem; 