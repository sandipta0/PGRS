import React from 'react';
import { ListItem, ListItemIcon, ListItemText, ListItemButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const SideNavItem = ({ icon, text, path, isActive, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(path);
    }
  };

  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={handleClick}
        sx={{
          backgroundColor: isActive ? 'rgba(25, 118, 210, 0.08)' : 'transparent',
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.04)',
          },
          borderRadius: 1,
          mb: 1,
        }}
      >
        <ListItemIcon sx={{ minWidth: 40, color: isActive ? 'primary.main' : 'text.secondary' }}>
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={text}
          sx={{
            color: isActive ? 'primary.main' : 'text.primary',
            '& .MuiTypography-root': {
              fontWeight: isActive ? 600 : 400,
            },
          }}
        />
      </ListItemButton>
    </ListItem>
  );
};

export default SideNavItem; 