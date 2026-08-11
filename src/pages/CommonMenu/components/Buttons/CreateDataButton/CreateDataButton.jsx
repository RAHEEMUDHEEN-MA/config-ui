import React, { useState } from 'react';
import { Button } from '@mui/material';
import { Add } from '@mui/icons-material';
import { toast } from 'sonner';

import DrawerRegistry from './DrawerRegistry';

const CreateDataButton = ({ createForm, onRefresh }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCloseDrawer = () => {
    // dispatch(clearUserActionSuccess());
    setIsOpen(false);
  };

  const DrawerComponent = DrawerRegistry[createForm?.formId] || DrawerRegistry['genericCreate'];

  const Icon = createForm?.buttonIcon || Add;
  const startIcon = (
    <Icon sx={{ fontSize: '1.3rem', margin: 'auto 0' }} />
  );

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        startIcon={startIcon}
        variant="contained"
        color="primary"
        disableElevation
        sx={{ 
          borderRadius: '999px', 
          height: { xs: '40px', sm: '42px' },
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.875rem',
          padding: '6px 20px',
          backgroundColor: 'brand.dark',
          color: 'brand.surface',
          boxShadow: 'none',
          transition: 'background-color 0.2s',
          '&:hover': {
            backgroundColor: 'brand.darkHover',
            boxShadow: 'none',
          }
        }}
      >
        {createForm?.buttonLabel || 'Create Data'}
      </Button>

      {isOpen &&
        (DrawerComponent ? (
          <DrawerComponent
            open={isOpen}
            handleClose={handleCloseDrawer}
            createForm={createForm}
            menuConfig={createForm?.menuConfig}
            onRefresh={onRefresh}
          />
        ) : (
          (() => {
            toast.warn('Create Data Form Not Configured');
            setIsOpen(false);
            return null;
          })()
        ))}
    </>
  );
};

export default CreateDataButton;
