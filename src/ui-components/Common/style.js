
const style = () => ({
  commonModalContent: {
    '&.MuiBox-root': {
      position: 'absolute',
      padding: '20px !important',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      boxShadow: 24,
      borderRadius: '11px',
      height: 'fit-content',
      backgroundColor: '#FCFCFC'
    }
  },
  commonDrawerContent: {
    '&.MuiBox-root': {
      position: 'relative',
      padding: '20px !important',
      top: '9%',
      height: '90vh',
      // backgroundColor: '#FCFCFC',
      overflowY: 'auto' 
    }
  },
  
  modalBoxHeader: {
    '&.MuiGrid-root': {
      width: '100%',
      marginLeft: '0px'
    }
  },
  modalHeadContent: {
    '&.MuiBox-root': {
      paddingTop: '15px',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#515151',
      position: 'relative',
      right: '10px'
    }
  },
  closeIconGrid: {
    '&.MuiGrid-root': {
      position: 'relative',
      top: '19px'
    }
  },
  closeIcon: {
    '&.MuiSvgIcon-root': {
      color: '#707070',
      cursor: 'pointer'
    }
  },
  headerUnderLine: {
    '&.MuiBox-root': {
      position: 'relative',
      width: '100%',
      height: '2px',
      zIndex: '1'
    }
  },
  modalboxComponet: {
    '&.MuiBox-root': {
      height: 'fit-content',
      overflow: 'auto',
      scrollbarWidth: '10px',
      '-ms-overflow-style': 'none',
      '::-webkit-scrollbar': { display: 'none' },
      padding: '20px',
      marginTop: '13px',
      borderRadius: 4
    }
  },
 

});

export default style;
