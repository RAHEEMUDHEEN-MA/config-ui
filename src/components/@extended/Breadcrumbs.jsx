
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MuiBreadcrumbs from '@mui/material/Breadcrumbs';
import { Grid, Typography } from '@mui/material';

// ==============================|| BREADCRUMBS ||============================== //

const Breadcrumbs = ({
  navigation
  // title,
  // ...others
}) => {
  const location = useLocation();
  const [main, setMain] = useState();
  const [item, setItem] = useState();

  const getCollapse = (menu) => {
    if (menu.children) {
      menu.children.filter((collapse) => {
        if (collapse.type && collapse.type === 'collapse') {
          getCollapse(collapse);
        } else if (collapse.type && collapse.type === 'item') {
          if (location.pathname === collapse.url) {
            setMain(menu);
            setItem(collapse);
          }
        }
        return false;
      });
    }
  };

  useEffect(() => {
    navigation?.items?.map((menu) => {
      if (menu.type && menu.type === 'group') {
        getCollapse(menu);
      }
      return false;
    });
  });

  if (location.pathname === '/breadcrumbs') {
    location.pathname = '/dashboard/analytics';
  }

  let mainContent;
  let itemContent;
  let breadcrumbContent = <Typography />;
  let itemTitle = '';

  // collapse item
  if (main && main.type === 'collapse') {
    mainContent = (
      <Typography component={Link} to={document.location.pathname} variant="h6" sx={{ textDecoration: 'none' }} color="textSecondary">
        {main.title}
      </Typography>
    );
  }
  function modifyUrl(url) {
    if (typeof url !== 'string') return ''; // Ensure url is a string
    try {
      let modifiedUrl = url.replace(/^\/+/, '');
      modifiedUrl = modifiedUrl.replace(/\//g, ' / ');
      modifiedUrl = modifiedUrl.replace(/\b\w/g, (char) => char.toUpperCase());
      modifiedUrl = modifiedUrl.replace(/([A-Z])/g, ' $1').trim();
      return modifiedUrl;
    } catch (error) {
      console.error('Error modifying URL:', error);
      return ''; 
    }
  }
  
  // items
  if (item && item.type === 'item' && typeof item.url === 'string') {
    itemTitle = modifyUrl(item.url);
    itemContent = (
      <Typography variant="subtitle1" color="textPrimary">
        {itemTitle}
      </Typography>
    );

    // main
    if (item.breadcrumbs !== false) {
      breadcrumbContent = (
        <Grid
          container
          direction="column"
          sx={{ mb: 2,ml:"5px", bgcolor: 'transparent' }}
          justifyContent="flex-start"
          alignItems="flex-start"
          spacing={1}
        >
          <Grid item>
            <MuiBreadcrumbs aria-label="breadcrumb">
              <Typography component={Link} to="/" color="textSecondary" variant="h6" sx={{ textDecoration: 'none' }}>
                Home
              </Typography>
              {mainContent}
              {itemContent}
            </MuiBreadcrumbs>
          </Grid>
        </Grid>
      );
    }
  }

  return breadcrumbContent;
};

Breadcrumbs.propTypes = {
  navigation: PropTypes.object,
  title: PropTypes.bool
};

export default Breadcrumbs;
