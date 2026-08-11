const fontSize = {
  fontSize12px: '12px',
  fontSize13px: '13px',
  fontSize14px: '14px',
  fontSize15px: '15px',
  fontSize16px: '16px',
  fontSize18px: '18px'
};

const style = (theme) => ({
  //-------------------------list commonStyle-----------------------//
  // sx= {style.addFeildValue}
  // style={{
  //   display: 'flex',
  //   justifyContent: 'space-between',
  //   paddingLeft: '10px',
  //   paddingRight: '25px',
  //   paddingTop: '4px',
  //   alignItems: 'center'
  // }}
  parantAddFeildValue: {
    overflowX: 'hidden',
    backgroundColor: 'rgb(245 245 245)'
  },
  addFeildValue: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingLeft: '10px',
    paddingRight: '25px',
    paddingTop: '4px',
    alignItems: 'center'
  },

  listGrid1: {
    '&.MuiGrid-root': {
      padding: '20px',
      paddingBottom: '0px',
      fontFamily: theme.palette.fontFamily
    }
  },
  /*******************list header***************** */
  listSelect: {
    '&.MuiInputBase-root.MuiOutlinedInput-root': {
      width: '120px',
      height: '45px',
      borderRadius: 0,
      borderTopLeftRadius: 6,
      borderBottomLeftRadius: 6,
      borderRightColor: 'transparent',
      '& fieldset': {
        borderColor: 'none'
      },
      backgroundColor: 'white'
    }
  },

  slctRfqId1: {
    '&.MuiFormControl-root': {
      width: '120px',
      backgroundColor: theme.palette.color.transparent,
      fontFamily: theme.palette.fontFamily
    },
    '& .MuiInputLabel-root': {
      top: '-1px',
      paddingLeft: '12px',
      fontSize: fontSize.fontSize15px,
      fontFamily: theme.palette.fontFamily
    },
    '& .MuiOutlinedInput-root': {
      padding: '1px 14px',
      '& fieldset': {
        borderColor: 'none',
        borderRadius: 0,
        height: 50,
        borderTopLeftRadius: 6,
        borderBottomLeftRadius: 6,
        borderRightColor: theme.palette.color.transparent
      }
    },
    '&.MuiFormControl-root .MuiInputBase-root': {
      '&:hover fieldset': {
        borderColor: '#a6a3a6de'
      },
      '&.Mui-focused fieldset': {
        borderColor: '#a6a3a6de'
      }
    }
  },
  listSearch: {
    backgroundColor: 'white',

    '&:focus': {
      borderColor: 'transparent'
    },
    '&.MuiOutlinedInput-root': {
      backgroundColor: 'white',

      '&.Mui-focused': {
        borderColor: 'transparent',
        boxShadow: 'none'
      },
      '&.MuiInputBase-adornedStart.Mui-focused': {
        borderColor: 'transparent',
        backgroundColor: 'white'
      }
    },

    '&.MuiFormControl-root': {
      fontFamily: theme.palette.fontFamily
    },
    '& .MuiFormControl-root-MuiTextField-root .MuiOutlinedInput-root': {
      paddingTop: '1px'
    },
    '& .MuiOutlinedInput-root': {
      backgroundColor: 'white',

      '& fieldset': {
        borderColor: 'none',
        borderRadius: 0,
        height: 50,
        paddingBlock: '10px',
        borderTopRightRadius: 6,
        borderBottomRightRadius: 6
      },
      padding: '10.5px 18px 1.5px  14px'
    },
    '&.MuiFormControl-root .MuiInputBase-root': {
      backgroundColor: 'white',
      fontSize: fontSize.fontSize15px,
      paddingTop: '1px',
      width: '75%',
      fontFamily: theme.palette.fontFamily,
      '&:hover fieldset': {
        borderColor: '#a6a3a6de'
      },
      '&.Mui-focused fieldset': {
        borderColor: '#a6a3a6de'
      }
    },
    '@media (max-width: 1300px)': {
      '&.MuiFormControl-root': {
        width: '270px'
      }
    },
    '@media (min-width: 1300px)': {
      '&.MuiFormControl-root': {
        width: '400px'
      }
    },
    '@media (max-width: 462px)': {
      '&.MuiFormControl-root': {
        marginTop: '8px !important'
      }
    }
  },
  listSecGrid: {
    '&.MuiGrid-root': {
      display: 'flex'
    },
    '@media (min-width: 1266px)': {
      justifyContent: 'flex-end'
    }
  },
  txtfiletr: {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: 'none',
        borderRadius: '4px',
        height: '53px',
        paddingBlock: '10px'
      }
    },
    '&.MuiFormControl-root .MuiInputBase-root': {
      width: '140px',
      backgroundColor: '#F9FBFF',
      '&:hover fieldset': {
        borderColor: '#a6a3a6de'
      },
      '&.Mui-focused fieldset': {
        borderColor: '#a6a3a6de'
      }
    }
  },
  fontFmlyCommon: {
    fontFamily: theme.palette.fontFamily
  },
  txtsor1: {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: 'none',
        borderRadius: '4px',
        height: '53px',
        paddingBlock: '10px'
      },
      lineHeight: '2em'
    },
    '&.MuiFormControl-root .MuiInputBase-root': {
      fontFamily: theme.palette.FontFamly,
      width: '180px',
      backgroundColor: 'transparent',
      '&:hover fieldset': {
        borderColor: '#a6a3a6de'
      },
      '&.Mui-focused fieldset': {
        borderColor: '#a6a3a6de'
      }
    }
  },

  listFiltrLbl: {
    '&.MuiFormLabel-root': {
      padding: '1px',
      '&.Mui-focused': { top: '13px' },
      '&.MuiInputLabel-shrink': { top: '13px', backgroundColor: '#F9FBFF' }
    }
  },

  /*******************list end***************** */
  listBox: {
    '&.MuiBox-root': {
      display: 'flex',
      justifyContent: 'space-between',
      width: '100%'
    }
  },
  addBtnHead: {
    '&.MuiButtonBase-root': {
      marginLeft: '15px !important',
      width: '100px',
      backgroundColor: theme.palette.brand?.dark || '#1e293b',
      transition: 'background-color 0.3s ease-in-out',
      height: '45px'
    },
    '&:hover': {
      backgroundColor: theme.palette.brand?.darkHover || '#0f172a'
    },
    '@media (max-width: 1266px)': {
      marginTop: '2px',
      marginLeft: '0px !important'
    }
  },

  listTable: {
    '&.MuiTableContainerRoot': {
      overflowX: 'auto'
    }
  },
  tableStatusBox: {
    '&.MuiBox-root': {
      // end:"20px",
      width: 'fit-content',
      paddingBlock: '2px',
      paddingInline: '8px',
      borderRadius: '4px',
      color: '#f5f5f5',
      textTransform: 'capitalize',
      fontFamily: theme.palette.FontFamly
      // backgroundColor: '#2ECC71'
    }
  },
  listActionBtn: {
    '&.MuiButtonBase-root': {
      padding: '7px 7px',
      minWidth: '30px',
      backgroundColor: '#f0f0f0',
      color: '#000080',
      transition: 'background-color 0.3s ease-in-out',
      '&:hover': {
        backgroundColor: '#cdd0f2'
      },
      marginRight: '5px',
      marginTop: '2px'
    }
  },
  listTableHead: {
    '&.MuiTableCell-head': {
      fontFamily: theme.palette.FontFamly,
      fontSize: fontSize.fontSize16px,
      color: 'black',
      opacity: '.6',
      lineHeight: '1rem',
      padding: '20px 30px'
    },
    '&.MuiTableCell-root': {
      borderTop: '1px solid #E6E6E6'
    }
  },
  listTableBody: {
    '&.MuiTableCell-root': {
      fontFamily: theme.palette.FontFamly,
      fontSize: fontSize.fontSize16px,
      color: '#364152',
      // backgroundColor:"red",
      // textAlign:"right",
      textTransform: 'capitalize',
      // lineHeight: '2rem',
      padding: '1rem 30px'
    }
  },
  listTableBodyemail: {
    '&.MuiTableCell-root': {
      fontFamily: theme.palette.FontFamly,
      fontSize: fontSize.fontSize16px,
      color: theme.palette.color.ListCell2,
      lineHeight: '1rem'
    }
  },
  // for role and user list
  // listTableBodys: {
  //   '&.MuiTableCell-root': {
  //     fontFamily: theme.palette.FontFamly,
  //     fontSize: fontSize.fontSize16px,
  //     color: theme.palette.color.ListCell2,
  //     // textTransform: 'capitalize',
  //     lineHeight: '1rem'
  //   }
  // },

  listChipFilter: {
    '&.MuiChip-root': {
      paddingLeft: '0px',
      paddingRight: '0px',
      fontFamily: theme.palette.FontFamly,
      backgroundColor: 'white'
    },
    '& .MuiChip-label': {
      paddingLeft: '0px',
      paddingRight: '5px',
      paddingTop: '8px',
      fontFamily: theme.palette.FontFamly
    }
  },
  listActionIcon: {
    '&.MuiSvgIcon-root': {
      width: '0.8em',
      height: '0.8em'
    }
  },

  //-------------------------list Add-----------------------//


  addBtn: {
    '&.MuiButtonBase-root': {
      fontFamily: theme.palette.fontFamily,
      backgroundColor: theme.palette.brand?.dark || '#1e293b',
      transition: 'background-color 0.3s ease-in-out',
      '&:hover': {
        backgroundColor: theme.palette.brand?.darkHover || '#0f172a'
      }
    }
  },
  cancelBtn: {
    '&.MuiButtonBase-root': {
      fontFamily: theme.palette.fontFamily,
      color: 'white',
      backgroundColor: 'rgb(167, 7, 7)',
      transition: 'background-color 0.3s ease-in-out',
      '&:hover': {
        backgroundColor: 'rgb(117, 7, 7)'
      },

      marginRight: '10px'
    }
  },
  // listAddGrid: {
  //   '&.MuiGrid-root': {
  //     display: 'flex',
  //     justifyContent: 'flex-end'
  //   }
  // },

  listAddGrid: {
    display: 'flex',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: 0,
    width: '90%',
    gap: '15px',
    padding: theme.spacing(2)
    // backgroundColor:"green"
  },

  //  : {
  //     color: '#f8979a',
  //     backgroundColor: 'yellow'
  //   }

  //-------------------------list View-----------------------//
  viewHeading: {
    '&.MuiTypography-root': {
      color: 'Black'
    }
  },

  //-------------------------Modal View------------------------//
  viewModalLab: {
    '&.MuiTypography-root': {
      fontFamily: theme.palette.fontFamily,
      textTransform: 'capitalize',
      color: '#1B1B1B',
      opacity: 0.4
    }
  },
  viewModalContent: {
    '&.MuiTypography-root': {
      fontFamily: theme.palette.fontFamily,
      color: '#515151',
      opacity: 1,
      textTransform: 'capitalize',
      fontSize: fontSize.fontSize16px
    }
  },
  viewModalContentNoCaptailzing: {
    '&.MuiTypography-root': {
      fontFamily: theme.palette.fontFamily,
      color: '#515151',
      opacity: 1,
      fontSize: fontSize.fontSize16px
    }
  },

  viewModalContents: {
    '&.MuiTypography-root': {
      fontFamily: theme.palette.fontFamily,
      color: '#515151',
      opacity: 1,
      // textTransform: 'capitalize',
      fontSize: fontSize.fontSize16px
    }
  },

  viewModalContentEmail: {
    '&.MuiTypography-root': {
      fontFamily: theme.palette.fontFamily,
      color: '#515151',
      opacity: 1
    }
  },
  //-------------------------Textfield with icon------------------------//
  textfieldicon: {
    '& .MuiFormControl-root': {
      label: {
        color: '#1B1B1B',
        opacity: '.5',
        fontSize: '16px'
      },
      '&:hover': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        backgroundColor: '#FFFFFF'
      },
      '&.Mui-focused': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        backgroundColor: '#FFFFFF'
      }
    },
    '& .MuiInputLabel-root': {
      fontSize: '16px',
      color: '#1B1B1B',
      opacity: '0.5'
    },
    '& .MuiFilledInput-root': {
      backgroundColor: 'transparent',
      border: '1px solid #E6E6E6',
      borderRadius: '12px',
      fontSize: '16px',
      color: '#515151',
      textTransform: 'capitalize',
      '&:hover': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        backgroundColor: theme.palette.brand?.surface || '#ffffff'
      },
      '&.Mui-focused': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        backgroundColor: theme.palette.brand?.surface || '#ffffff',
        borderColor: theme.palette.primary.main
      }
    },
    '& .MuiFilledInput-underline:before': {
      borderBottom: 'none !important'
    },
    '& .MuiFilledInput-underline:after': {
      borderBottom: `1px solid ${theme.palette.primary.main}`
    }
  },

  autoComplteInput: {
    '&.MuiFormControl-root': {
      input: {
        color: theme.palette.text.boxtext,
        fontSize: fontSize.fontSize16px,
        top: '4px'
      }
    }
  },
  multiselectfield: {
    '&.MuiFilledInput-root': {
      backgroundColor: 'transparent',
      border: '1px solid #E6E6E6',
      borderRadius: '12px',
      fontSize: '16px',
      color: '#515151',
      textTransform: 'capitalize',
      '&:hover': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`
      },
      '&.Mui-focused': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        borderColor: theme.palette.primary.main
      },
      '& .MuiSelect-select': {
        backgroundColor: 'white',
        borderRadius: '12px'
      }
    },
    '&.MuiFilledInput-underline:before': {
      borderBottom: 'none !important'
    },
    '&.MuiFilledInput-underline:after': {
      borderBottom: `1px solid ${theme.palette.primary.main}`
    }
  },
  multiselectlabel: {
    '&.MuiInputLabel-root': {
      fontSize: '16px',
      color: '#1B1B1B',
      opacity: '0.5'
    }
  },
  countryDropdown: {
    '& .MuiFilledInput-root': {
      backgroundColor: 'transparent',
      border: '1px solid #E6E6E6',
      borderRadius: '12px',
      fontSize: '16px',
      color: '#515151',
      textTransform: 'capitalize',
      '&:hover': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        backgroundColor: 'white'
      },
      '&.Mui-focused': {
        boxShadow: `0 0 2px ${theme.palette.primary.main}`,
        borderColor: theme.palette.primary.main
      },
      '& .MuiSelect-select': {
        backgroundColor: 'white',
        borderRadius: '12px'
      },
      '&.MuiFilledInput-underline:before': {
        borderBottom: 'none !important'
      },
      '&.MuiFilledInput-underline:after': {
        borderBottom: `1px solid ${theme.palette.primary.main}`
      }
    }
  },
  DrawerActionBtnContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: 0,
    width: '90%',
    gap: '15px',
    padding: theme.spacing(2)
    // backgroundColor:"green"
  },
  ActionBtn: {
    backgroundColor: theme.palette.brand?.dark || '#1e293b',
    '&:hover': {
      backgroundColor: theme.palette.brand?.darkHover || '#0f172a'
    }
  }
});

export default style;
