import PropTypes from 'prop-types';
import { forwardRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

// material-ui
// import { useTheme } from '@mui/material/styles';
import { Avatar, Chip, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { Tooltip } from '@mui/material';

// project import
import { activeItem } from 'store/reducers/menu';

// ==============================|| NAVIGATION - LIST ITEM ||============================== //

const NavItem = ({ item, level }) => {
  // const theme = useTheme();
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const { drawerOpen, openItem } = useSelector((state) => state.menu);

  let itemTarget = '_self';
  if (item.target) {
    itemTarget = '_blank';
  }

  let listItemProps = { component: forwardRef((props, ref) => <Link ref={ref} {...props} to={item.url} target={itemTarget} />) };
  if (item?.external) {
    listItemProps = { component: 'a', href: item.url, target: itemTarget };
  }

  const itemHandler = (id) => {
    dispatch(activeItem({ openItem: [id] }));
  };

  const Icon = item.icon;
  const itemIcon = item.icon ? <Icon size={drawerOpen ? 18 : 22} style={{ fontSize: drawerOpen ? '1rem' : '1.25rem' }} /> : false;

  const isSelected = openItem.findIndex((id) => id === item.id) > -1;
  // active menu item on page load
  useEffect(() => {
    if (pathname.includes(item.url)) {
      dispatch(activeItem({ openItem: [item.id] }));
    }
    // eslint-disable-next-line
  }, [pathname]);

  const textColor = 'text.primary';
  const iconSelectedColor = '#1890ff';

  return (
    <ListItemButton
      {...listItemProps}
      disabled={item.disabled}
      onClick={() => itemHandler(item.id)}
      selected={isSelected}
      sx={{
        zIndex: 1201,
        mx: drawerOpen ? 1.5 : 0,
        mb: 0.5,
        py: 1,
        px: 2,
        borderRadius: drawerOpen ? '999px' : '8px',
        color: 'brand.textPrimary',
        transition: 'all 0.2s',
        ...(drawerOpen && {
          '&:hover': {
            bgcolor: 'brand.surfaceHover',
            color: 'brand.dark'
          },
          '&.Mui-selected': {
            bgcolor: 'brand.dark',
            color: 'brand.surface',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            '&:hover': {
              color: 'brand.surface',
              bgcolor: 'brand.darkHover'
            }
          }
        }),
        ...(!drawerOpen && {
          '&:hover': {
            bgcolor: 'brand.surfaceHover',
            color: 'brand.dark'
          },
          '&.Mui-selected': {
            bgcolor: 'brand.dark',
            color: 'brand.surface',
            '&:hover': {
              bgcolor: 'brand.darkHover'
            }
          }
        })
      }}
    >
      {itemIcon && (
        <ListItemIcon
          sx={{
            minWidth: 32,
            color: isSelected ? 'brand.surface' : 'inherit',
            ...(!drawerOpen && {
              borderRadius: 1.5,
              width: 36,
              height: 36,
              alignItems: 'center',
              justifyContent: 'center',
            })
          }}
        >
          {itemIcon}
        </ListItemIcon>
      )}
      {(drawerOpen || (!drawerOpen && level !== 1)) && (
        <ListItemText
          primary={
            <Tooltip enterDelay={700} title={item.label || item.title}>
              <Typography variant="body1" sx={{ color: isSelected ? 'brand.surface' : 'inherit', fontWeight: 400, textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden", display: "block" }}>
                {item.title}
              </Typography>
            </Tooltip>
          }
        />
      )}
      {(drawerOpen || (!drawerOpen && level !== 1)) && item.chip && (
        <Chip
          color={item.chip.color}
          variant={item.chip.variant}
          size={item.chip.size}
          label={item.chip.label}
          avatar={item.chip.avatar && <Avatar>{item.chip.avatar}</Avatar>}
        />
      )}
    </ListItemButton>
  );
};

NavItem.propTypes = {
  item: PropTypes.object,
  level: PropTypes.number
};

export default NavItem;
