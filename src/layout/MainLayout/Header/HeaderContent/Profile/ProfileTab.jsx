import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// material-ui
import { useDispatch } from 'react-redux';
import { useTheme } from '@mui/material/styles';
import { List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { userLogout } from 'container/LoginContainer/slice';
// assets
import { EditOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';

// ==============================|| HEADER PROFILE - PROFILE TAB ||============================== //

const ProfileTab = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    dispatch(userLogout({ navigate: navigate }));
  };
  const [selectedIndex, setSelectedIndex] = useState(0);
  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };

  return (
    <List component="nav" sx={{ p: 0, '& .MuiListItemIcon-root': { minWidth: 36, color: 'brand.textMuted' } }}>
      <ListItemButton 
        selected={selectedIndex === 0} 
        onClick={(event) => handleListItemClick(event, 0)}
        sx={{ borderRadius: '8px', mb: 0.5, '&.Mui-selected': { bgcolor: 'brand.surfaceHover' } }}
      >
        <ListItemIcon>
          <EditOutlined sx={{ fontSize: '1.2rem' }} />
        </ListItemIcon>
        <ListItemText primary={<Typography variant="body2" fontWeight={500} color="brand.textPrimary">Edit Profile</Typography>} />
      </ListItemButton>
      <ListItemButton 
        selected={selectedIndex === 1} 
        onClick={(event) => handleListItemClick(event, 1)}
        sx={{ borderRadius: '8px', mb: 0.5, '&.Mui-selected': { bgcolor: 'brand.surfaceHover' } }}
      >
        <ListItemIcon>
          <UserOutlined sx={{ fontSize: '1.2rem' }} />
        </ListItemIcon>
        <ListItemText primary={<Typography variant="body2" fontWeight={500} color="brand.textPrimary">View Profile</Typography>} />
      </ListItemButton>
      <ListItemButton 
        selected={selectedIndex === 2} 
        onClick={handleLogout}
        sx={{ borderRadius: '8px', '&:hover': { color: 'error.main', '& .MuiListItemIcon-root': { color: 'error.main' } } }}
      >
        <ListItemIcon>
          <LogoutOutlined sx={{ fontSize: '1.2rem' }} />
        </ListItemIcon>
        <ListItemText primary={<Typography variant="body2" fontWeight={500}>Logout</Typography>} />
      </ListItemButton>
    </List>
  );
};

ProfileTab.propTypes = {
  handleLogout: PropTypes.func
};

export default ProfileTab;
