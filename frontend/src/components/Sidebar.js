import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Tooltip,
  Box,
  Divider,
  Typography,
  useTheme,
  styled
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ListAltIcon from '@mui/icons-material/ListAlt';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import StorefrontIcon from '@mui/icons-material/Storefront';
import DateRangeIcon from '@mui/icons-material/DateRange';
import PeopleIcon from '@mui/icons-material/People';

const drawerWidth = 220;

const SidebarContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100vh',
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 60%, ${theme.palette.primary.light} 100%)`,
}));

const navItems = [
  {
    label: 'Summary',
    path: '/',
    icon: <DateRangeIcon />,
  },
  {
    label: 'Files',
    path: '/files',
    icon: <ListAltIcon />,
  },
  {
    label: 'Add CSV',
    path: '/add',
    icon: <CloudUploadIcon />,
  },
  {
    label: 'Foodcourt',
    path: '/food',
    icon: <RestaurantMenuIcon />,
  },
  {
    label: 'Outlet List',
    path: '/outlet',
    icon: <StorefrontIcon />,
  },
  {
    label: 'Waiters',
    path: '/waiter',
    icon: <PeopleIcon />,
  },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? 64 : drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: collapsed ? 64 : drawerWidth,
          boxSizing: 'border-box',
          background: 'inherit',
          borderRight: `1px solid ${theme.palette.divider}`,
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        },
      }}
    >
      <SidebarContainer>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', p: 2 }}>
          {!collapsed && (
            <Typography variant="h6" sx={{ fontWeight: 'bold', letterSpacing: 1, color: theme.palette.primary.main }}>
              Dashboard
            </Typography>
          )}
          <IconButton onClick={onToggle} size="small" sx={{ ml: collapsed ? 0 : 1 }}>
            <MenuIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ flexGrow: 1 }}>
          {navItems.map((item) => {
            const selected = location.pathname === item.path;
            return (
              <Tooltip key={item.path} title={collapsed ? item.label : ''} placement="right">
                <ListItemButton
                  selected={selected}
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    my: 0.5,
                    mx: 1,
                    background: selected ? theme.palette.primary.light : 'transparent',
                    color: selected ? theme.palette.primary.main : theme.palette.text.primary,
                    '&:hover': {
                      background: theme.palette.action.hover,
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: selected ? theme.palette.primary.main : theme.palette.text.secondary, minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && <ListItemText primary={item.label} />}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
        <Divider />
        {/* Add any footer or logout here if needed */}
      </SidebarContainer>
    </Drawer>
  );
} 