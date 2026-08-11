import PropTypes from 'prop-types';
import { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
// material-ui
import { useTheme } from '@mui/material/styles';
import {
  Avatar,
  Box,
  ButtonBase,
  CardContent,
  ClickAwayListener,
  Grid,
  Paper,
  Popper,
  Stack,
  Typography,
  Divider
} from '@mui/material';

// project import
import MainCard from 'components/MainCard';
import Transitions from 'components/@extended/Transitions';
import ProfileTab from './ProfileTab';

// assets
import avatar1 from 'assets/images/users/profile.png';

// ==============================|| HEADER CONTENT - PROFILE ||============================== //

const Profile = () => {
  const theme = useTheme();
  
  // Extract user data from local storage or redux
  const loginData = useSelector((state) => state.login.data);
  const localUserStr = localStorage.getItem(import.meta.env.REACT_APP_LOGINUSER || 'adminUser');
  let userData = null;
  try {
    if (localUserStr) {
      userData = JSON.parse(localUserStr)?.user;
    }
  } catch(e) {}
  
  const userName = userData?.name || loginData?.user?.name || loginData?.fullName || 'Admin User';
  const userRole = userData?.role || loginData?.user?.role || loginData?.role || 'Administrator';

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  const iconBackColorOpen = 'brand.surfaceHover';

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <ButtonBase
        sx={{
          p: 0.5,
          bgcolor: open ? iconBackColorOpen : 'transparent',
          borderRadius: '999px',
          '&:hover': { bgcolor: 'brand.surfaceHover' }
        }}
        aria-label="open profile"
        ref={anchorRef}
        aria-controls={open ? 'profile-grow' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
      >
        <Avatar alt="profile user" src={avatar1} sx={{ width: 36, height: 36 }} />
      </ButtonBase>
      <Popper
        placement="bottom-end"
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
        popperOptions={{
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, 9]
              }
            }
          ]
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            {open && (
              <Paper
                sx={{
                  borderRadius: '16px',
                  boxShadow: 'none',
                  border: '1px solid',
                  borderColor: 'brand.border',
                  width: 260,
                  minWidth: 240,
                  maxWidth: 290,
                  bgcolor: 'brand.surface',
                  [theme.breakpoints.down('md')]: {
                    maxWidth: 250
                  }
                }}
              >
                <ClickAwayListener onClickAway={handleClose}>
                  <MainCard elevation={0} border={false} content={false} sx={{ bgcolor: 'transparent' }}>
                    <CardContent sx={{ px: 2.5, pt: 3, pb: 2 }}>
                      <Grid container justifyContent="space-between" alignItems="center">
                        <Grid item>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar alt="profile user" src={avatar1} sx={{ width: 44, height: 44 }} />
                            <Stack>
                              <Typography variant="subtitle1" fontWeight={600} color="brand.textPrimary"> {userName}</Typography>
                              <Typography variant="caption" color="brand.textMuted" fontWeight={500}>
                                {userRole}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Grid>
                      </Grid>
                    </CardContent>
                    {open && (
                      <Box sx={{ pb: 1.5, px: 1 }}>
                        <Divider sx={{ borderColor: 'brand.border', mb: 1, mx: 1.5 }} />
                        <ProfileTab />
                      </Box>
                    )}
                  </MainCard>
                </ClickAwayListener>
              </Paper>
            )}
          </Transitions>
        )}
      </Popper>
    </Box>
  );
};

export default Profile;
