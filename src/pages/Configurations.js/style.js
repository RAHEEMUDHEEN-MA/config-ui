const styles = () => ({
  cusRfqOnboardingTopBox: {
    '&.MuiBox-root': {
      background: `linear-gradient(to bottom, #2536641c 0%, ${'#ffffff'} 100%)`,
      borderRadius: '6px !important',
      padding: '30px 30px  '
    }
  },
  cmnDrawerButton2: {
    '&.MuiButtonBase-root': {
      color: '#ffffff',
      border: `1px solid ${'#253664'}`,
      backgroundColor: `${'#253664'}`,
      fontSize: 16,
      fontWeight: '500',
    //   fontFamily: theme.palette.fontFamily,
      height: '42px',
      width: '20%',
      borderRadius: '10px'
    }
  },
  customsViewDetTypo: {
    '&.MuiTypography-root': {
      fontSize: 12,
    //   fontFamily: theme.palette.fontFamily,
      color: '#FFFFFF',
      fontWeight: 500,
      opacity: '1',
      textAlign: 'left',
      letterSpacing: '0px',
      textTransform: 'none'
    }
  }
});
export default styles;
